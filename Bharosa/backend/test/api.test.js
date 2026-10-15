import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from '../src/server.js'

test('health and form API responses', async () => {
  const server = createServer().listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    let response = await fetch(`${base}/api/health`)
    assert.equal(response.status, 200)
    assert.equal((await response.json()).ok, true)

    response = await fetch(`${base}/api/actions/addCategory`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({name: 'Painters', icon: '🎨', description: 'A useful painting category'})})
    assert.equal(response.status, 200)
    assert.equal((await response.json()).role, 'admin')

    response = await fetch(`${base}/api/actions/addCategory`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({name: '', icon: '', description: ''})})
    assert.equal(response.status, 400)
    assert.ok((await response.json()).errors.name)

    response = await fetch(`${base}/api/actions/addCategory`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{bad'})
    assert.equal(response.status, 400)

    response = await fetch(`${base}/api/actions/unknown`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}' })
    assert.equal(response.status, 404)
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
})
