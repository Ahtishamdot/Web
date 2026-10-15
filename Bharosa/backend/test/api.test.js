import test from 'node:test'
import assert from 'node:assert/strict'
import { createAppServer } from '../src/server.js'

function start() {
  return new Promise(resolve => {
    const server = createAppServer().listen(0, '127.0.0.1', () => {
      resolve({ server, base: `http://127.0.0.1:${server.address().port}` })
    })
  })
}

async function request(base, path, method, body) {
  const response = await fetch(base + path, {
    method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  return { status: response.status, body: await response.json() }
}

test('API validates all submissions and demonstrates CRUD workflow', async (t) => {
  const { server, base } = await start()
  t.after(() => new Promise(resolve => server.close(resolve)))
  let response = await request(base, '/api/tasks', 'POST', { title: 'No', category: 'Plumbers', city: 'Abbottabad', budget: '200', details: 'short' })
  assert.equal(response.status, 400)
  assert.ok(response.body.errors.budget)
  assert.ok(response.body.errors.details)

  response = await request(base, '/api/categories', 'POST', { name: 'Gardening', icon: '🌿', description: 'Gardening and lawn care.' })
  assert.equal(response.status, 201)
  const categories = await fetch(base + '/api/categories').then(res => res.json())
  assert.ok(categories.items.some(item => item.name === 'Gardening'))

  response = await request(base, '/api/tasks', 'POST', { title: 'Garden cleanup', category: 'Gardening', city: 'Abbottabad', budget: 1800, details: 'Please tidy my garden.' })
  assert.equal(response.status, 201)
  const taskId = response.body.item.id
  response = await request(base, '/api/tasks/update', 'PATCH', { taskId, budget: 2200, status: 'Assigned', details: 'Please come on Saturday.' })
  assert.equal(response.status, 200)
  response = await request(base, '/api/tasks/cancel', 'POST', { taskId, reason: 'No longer needed', confirm: true })
  assert.equal(response.status, 200)
  assert.equal(response.body.item.status, 'Cancelled')

  response = await request(base, '/api/services', 'POST', { name: 'Garden trimming', category: 'Gardening', price: 1000, availability: 'Weekends', description: 'We will trim the garden.' })
  assert.equal(response.status, 201)
  const serviceId = response.body.item.id
  response = await request(base, '/api/services/update', 'PATCH', { serviceId, price: 900, availability: 'Every day', description: 'Garden work now available daily.' })
  assert.equal(response.status, 200)
  response = await request(base, '/api/services/remove', 'POST', { serviceId, reason: 'No longer offered', confirm: true })
  assert.equal(response.status, 200)

  response = await request(base, '/api/providers/status', 'PATCH', { providerId: 2, status: 'Suspended', notes: 'Awaiting verification documents.' })
  assert.equal(response.status, 200)
  response = await request(base, '/api/users/remove', 'POST', { userId: 3, reason: 'Fake profile', confirm: true })
  assert.equal(response.status, 200)
  const users = await fetch(base + '/api/users').then(res => res.json())
  assert.ok(!users.items.some(user => user.id === 3))
  assert.equal((await fetch(base + '/api/health')).status, 200)
})
