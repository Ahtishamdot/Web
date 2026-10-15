import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { formSchemas, initialCategories, validateForm } from '../shared/schemas.js'

// Demo-only in-memory data. Reset on every backend restart.
export const store = {
  categories: initialCategories.map((name, index) => ({
    id: index + 1, name, icon: '🔧', description: `Providers offering ${name.toLowerCase()}.`,
  })),
  tasks: [
    { id: 101, title: 'Fix kitchen tap', category: 'Plumbers', city: 'Abbottabad', budget: 1500, details: 'Repair the leaking kitchen tap.', status: 'Open' },
    { id: 102, title: 'Deep clean 3-bed house', category: 'Maids & cleaners', city: 'Islamabad', budget: 4000, details: 'Deep cleaning for three-bedroom house.', status: 'Assigned' },
    { id: 103, title: 'Math tutor for O-levels', category: 'Tutors', city: 'Rawalpindi', budget: 8000, details: 'Weekly mathematics lessons.', status: 'Completed' },
  ],
  services: [
    { id: 201, name: 'Electrical wiring repair', category: 'Electricians', price: 2000, availability: 'Weekdays', description: 'Residential electrical wiring repairs.' },
    { id: 202, name: 'Fan installation', category: 'Electricians', price: 800, availability: 'Every day', description: 'Installation of ceiling and wall fans.' },
    { id: 203, name: 'Full house rewiring', category: 'Electricians', price: 25000, availability: 'Weekends', description: 'Full residential electrical rewiring.' },
  ],
  users: [
    { id: 1, name: 'Ayesha Khan', role: 'Customer', city: 'Islamabad', status: 'Active' },
    { id: 2, name: 'Imran Ali', role: 'Service provider', city: 'Abbottabad', status: 'Verified' },
    { id: 3, name: 'Bilal Ahmed', role: 'Service provider', city: 'Rawalpindi', status: 'Pending' },
  ],
}

function send(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(payload))
}

async function readJson(req) {
  const contentType = req.headers['content-type'] ?? ''
  if (!contentType.toLowerCase().includes('application/json')) {
    throw { status: 415, message: 'Use application/json.' }
  }
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > 64 * 1024) throw { status: 413, message: 'Request too large.' }
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw { status: 400, message: 'Invalid JSON.' }
  }
}

const nextId = (rows, start) => Math.max(start - 1, ...rows.map(row => row.id)) + 1
const findById = (rows, id) => rows.find(item => item.id === id)

const routes = {
  'POST /api/tasks': 'postTask',
  'PATCH /api/tasks/update': 'updateTask',
  'POST /api/tasks/cancel': 'cancelTask',
  'POST /api/services': 'addService',
  'PATCH /api/services/update': 'editService',
  'POST /api/services/remove': 'removeService',
  'POST /api/categories': 'addCategory',
  'PATCH /api/providers/status': 'editProviderStatus',
  'POST /api/users/remove': 'removeUser',
}

export async function handler(req, res) {
  const path = (req.url ?? '').split('?')[0]
  const method = req.method ?? 'GET'
  if (method === 'GET') {
    if (path === '/api/health') return send(res, 200, { status: 'ok' })
    if (path === '/api/tasks') return send(res, 200, { items: store.tasks })
    if (path === '/api/services') return send(res, 200, { items: store.services })
    if (path === '/api/users') return send(res, 200, { items: store.users })
    if (path === '/api/categories') return send(res, 200, { items: store.categories })
  }
  const action = routes[`${method} ${path}`]
  if (!action || !formSchemas[action]) return send(res, 404, { message: 'Endpoint not found.' })

  try {
    const incoming = await readJson(req)
    const parsed = validateForm(action, incoming)
    if (!parsed.success) return send(res, 400, { message: 'Please fix the highlighted fields.', errors: parsed.errors })
    const d = parsed.data

    // Dynamically added categories must exist in the directory.
    if ((action === 'postTask' || action === 'addService') &&
        !store.categories.some(cat => cat.name === d.category)) {
      return send(res, 400, { message: 'Invalid category.', errors: { category: 'Choose an existing category.' } })
    }

    switch (action) {
      case 'postTask': {
        const item = { id: nextId(store.tasks, 101), ...d, status: 'Open' }
        store.tasks.push(item)
        return send(res, 201, { message: `Task #${item.id} posted.`, item })
      }
      case 'updateTask': {
        const item = findById(store.tasks, d.taskId)
        if (!item) return send(res, 404, { message: 'Task ID not found.', errors: { taskId: 'This task does not exist.' } })
        if (item.status === 'Cancelled') return send(res, 409, { message: 'Cancelled tasks cannot be updated.' })
        Object.assign(item, { budget: d.budget, details: d.details, status: d.status })
        return send(res, 200, { message: `Task #${item.id} updated.`, item })
      }
      case 'cancelTask': {
        const item = findById(store.tasks, d.taskId)
        if (!item) return send(res, 404, { message: 'Task ID not found.', errors: { taskId: 'This task does not exist.' } })
        if (item.status === 'Cancelled') return send(res, 409, { message: 'This task is already cancelled.' })
        item.status = 'Cancelled'
        item.cancelReason = d.reason
        return send(res, 200, { message: `Task #${item.id} cancelled.`, item })
      }
      case 'addService': {
        const item = { id: nextId(store.services, 201), ...d }
        store.services.push(item)
        return send(res, 201, { message: `Service #${item.id} added.`, item })
      }
      case 'editService': {
        const item = findById(store.services, d.serviceId)
        if (!item) return send(res, 404, { message: 'Service ID not found.', errors: { serviceId: 'This service does not exist.' } })
        Object.assign(item, { price: d.price, availability: d.availability, description: d.description })
        return send(res, 200, { message: `Service #${item.id} updated.`, item })
      }
      case 'removeService': {
        const index = store.services.findIndex(item => item.id === d.serviceId)
        if (index < 0) return send(res, 404, { message: 'Service ID not found.', errors: { serviceId: 'This service does not exist.' } })
        const [item] = store.services.splice(index, 1)
        return send(res, 200, { message: `Service #${item.id} removed.`, item })
      }
      case 'addCategory': {
        if (store.categories.some(cat => cat.name.toLowerCase() === d.name.toLowerCase())) {
          return send(res, 409, { message: 'Category already exists.', errors: { name: 'Choose a different category name.' } })
        }
        const item = { id: nextId(store.categories, 1), ...d }
        store.categories.push(item)
        return send(res, 201, { message: `Category "${item.name}" added.`, item })
      }
      case 'editProviderStatus': {
        const item = findById(store.users, d.providerId)
        if (!item || item.role !== 'Service provider') {
          return send(res, 404, { message: 'Provider ID not found.', errors: { providerId: 'This provider does not exist.' } })
        }
        item.status = d.status
        item.statusNotes = d.notes
        return send(res, 200, { message: `Provider #${item.id} status updated.`, item })
      }
      case 'removeUser': {
        const index = store.users.findIndex(user => user.id === d.userId)
        if (index < 0) return send(res, 404, { message: 'User ID not found.', errors: { userId: 'This user does not exist.' } })
        const [item] = store.users.splice(index, 1)
        return send(res, 200, { message: `User #${item.id} removed.`, item })
      }
    }
  } catch (error) {
    if (error?.status) return send(res, error.status, { message: error.message })
    console.error(error)
    return send(res, 500, { message: 'Unexpected server error.' })
  }
}

export const createAppServer = () => createServer(handler)

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT || 4000)
  createAppServer().listen(port, () => {
    console.log(`Bharosa demo API listening at http://localhost:${port}`)
  })
}
