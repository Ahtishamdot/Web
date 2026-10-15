import test from 'node:test'
import assert from 'node:assert/strict'
import { ROLE_LABELS, ROLE_PAGES, ROUTE_ROLES } from '../../frontend/src/auth/roles.js'
import { FORM_SCHEMAS } from '../src/schemas.js'
import { readFileSync } from 'node:fs'

const actionPaths = {
  postTask: '/forms/post-task', updateTask: '/forms/update-task', cancelTask: '/forms/cancel-task',
  addService: '/forms/add-service', editService: '/forms/edit-service', removeService: '/forms/remove-service',
  addCategory: '/forms/add-category', editProviderStatus: '/forms/edit-provider-status', removeUser: '/forms/remove-user',
}

test('each role has exactly three forms and its own table, with no overlap', () => {
  assert.deepEqual(Object.keys(ROLE_LABELS).sort(), ['admin', 'customer', 'seller'])
  assert.equal(Object.values(ROLE_PAGES).flat().length, 12)
  assert.equal(new Set(Object.values(ROLE_PAGES).flat().map(item => item.to)).size, 12)
  for (const [role, pages] of Object.entries(ROLE_PAGES)) {
    assert.equal(pages.filter(page => page.type === 'form').length, 3, role)
    assert.equal(pages.filter(page => page.type === 'table').length, 1, role)
    for (const page of pages) assert.equal(ROUTE_ROLES[page.to], role)
  }
})

test('frontend/backend field schemas match, including types and options', () => {
  assert.equal(
    readFileSync(new URL('../src/schemas.js', import.meta.url), 'utf8'),
    readFileSync(new URL('../../frontend/src/validation/schemas.js', import.meta.url), 'utf8'),
    'Frontend/backend Zod definitions must stay identical',
  )
  for (const [action, schema] of Object.entries(FORM_SCHEMAS)) {
    assert.equal(ROUTE_ROLES[actionPaths[action]], schema.role)
  }
})
