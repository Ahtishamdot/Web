import http from 'node:http'
import { FORM_SCHEMAS, validateForm } from './schemas.js'

const PORT = Number(process.env.PORT || 4000)
const MAX_BODY_BYTES = 16 * 1024

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
  res.end(JSON.stringify(body))
}

export function createServer() {
  // This demo endpoint validates requests; it does NOT authenticate or persist data.
  return http.createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname
    if (req.method === 'GET' && path === '/api/health') {
      return sendJson(res, 200, { ok: true, service: 'Bharosa demo API' })
    }
    const match = /^\/api\/actions\/([a-zA-Z]+)$/.exec(path)
    if (!match) return sendJson(res, 404, { message: 'Endpoint not found.' })
    if (req.method !== 'POST') return sendJson(res, 405, { message: 'Method not allowed.' })
    const action = match[1]
    if (!Object.hasOwn(FORM_SCHEMAS, action)) return sendJson(res, 404, { message: 'Unknown form.' })
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) {
      return sendJson(res, 415, { message: 'Send JSON with Content-Type: application/json.' })
    }

    let body = ''
    try {
      for await (const chunk of req) {
        body += chunk.toString('utf8')
        if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) return sendJson(res, 413, { message: 'Form submission is too large.' })
      }
    } catch {
      if (!res.headersSent) sendJson(res, 400, { message: 'Unable to read request.' })
      return
    }

    let data
    try { data = JSON.parse(body) }
    catch { return sendJson(res, 400, { message: 'Invalid JSON.' }) }
    const validation = validateForm(action, data)
    if (!validation.valid) return sendJson(res, 400, { message: 'Please correct the highlighted fields.', errors: validation.errors })

    return sendJson(res, 200, {
      ok: true,
      action,
      role: FORM_SCHEMAS[action].role,
      message: `${FORM_SCHEMAS[action].title}: demo submission accepted (not saved).`,
    })
  })
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1].replaceAll('\\', '/')}`).href) {
  createServer().listen(PORT, () => console.log(`Bharosa demo API listening at http://localhost:${PORT}`))
}
