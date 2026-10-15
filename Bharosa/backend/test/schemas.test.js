import test from 'node:test'
import assert from 'node:assert/strict'
import { FORM_SCHEMAS, validateForm } from '../src/schemas.js'

const values = {
  string: 'A suitable description for testing',
  integer: 12,
  enum: (field) => field.options[0],
  boolean: true,
}

for (const [action, schema] of Object.entries(FORM_SCHEMAS)) {
  test(`${action}: valid typed payload`, () => {
    const sample = Object.fromEntries(Object.entries(schema.fields).map(([name, field]) => [name, field.type === 'enum' ? values.enum(field) : name === 'icon' ? '🎨' : values[field.type]]))
    assert.equal(validateForm(action, sample).valid, true)
  })
  test(`${action}: empty and incorrect types are rejected`, () => {
    const empty = Object.fromEntries(Object.keys(schema.fields).map((name) => [name, '']))
    assert.equal(validateForm(action, empty).valid, false)
    for (const [name, field] of Object.entries(schema.fields)) {
      const sample = Object.fromEntries(Object.entries(schema.fields).map(([key, type]) => [key, type.type === 'enum' ? values.enum(type) : key === 'icon' ? '🎨' : values[type.type]]))
      sample[name] = field.type === 'integer' ? '12.5' : field.type === 'boolean' ? false : field.type === 'enum' ? 'invalid choice' : 42
      assert.equal(validateForm(action, sample).valid, false, `${name} should be rejected`)
    }
  })
}

test('reject unknown actions, unexpected fields, and incorrect shapes', () => {
  assert.equal(validateForm('unknown', {}).valid, false)
  assert.equal(validateForm('addCategory', []).valid, false)
  assert.equal(validateForm('addCategory', null).valid, false)
  assert.equal(validateForm('addCategory', {name:'Cleaning', icon:'🧹', description:'Excellent cleaning services', admin:true}).valid, false)
})

test('integer values from browser input convert only from digit strings', () => {
  const base = { taskId:'101', reason:'Other', confirm:true }
  assert.equal(validateForm('cancelTask', base).valid, true)
  for (const taskId of ['1.5', '-1', '1e2', '0', 'Infinity', 0, 1.2]) {
    assert.equal(validateForm('cancelTask', {...base, taskId}).valid, false)
  }
})
