import test from 'node:test'
import assert from 'node:assert/strict'
import { FORM_SCHEMAS, ZOD_SCHEMAS, validateForm } from '../src/schemas.js'
import { z } from 'zod'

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

test('Zod schemas generate expected typed outputs for all nine forms', () => {
  assert.equal(Object.keys(ZOD_SCHEMAS).length, 9)
  const validation = ZOD_SCHEMAS.addService.safeParse({
    name: '  Electrical repair  ', category: 'Electricians', price: '2500',
    availability: 'Weekdays', description: '  Experienced electrician available.  ',
  })
  assert.equal(validation.success, true)
  assert.equal(validation.data.price, 2500)
  assert.equal(typeof validation.data.price, 'number')
  assert.equal(validation.data.name, 'Electrical repair')
  assert.equal(validation.data.description, 'Experienced electrician available.')
})

test('Zod errors use field paths, enforce strict shapes and booleans', () => {
  const result = ZOD_SCHEMAS.removeUser.safeParse({userId: '', reason: 'Other', confirm: 'true', isAdmin: true})
  assert.equal(result.success, false)
  const errors = validateForm('removeUser', {userId: '', reason: 'Other', confirm: 'true', isAdmin: true}).errors
  assert.ok(errors.userId)
  assert.ok(errors.confirm)
  assert.equal(errors.isAdmin, 'Unexpected field.')
})

test('numeric validation rejects unsafe and malformed values', () => {
  const valid = {taskId: 101, reason: 'Other', confirm: true}
  for (const invalid of ['1.5', '1e3', ' 2 ', '0', '-1', 1.1, Number.MAX_SAFE_INTEGER + 1, null, '', false]) {
    assert.equal(validateForm('cancelTask', {...valid, taskId: invalid}).valid, false, String(invalid))
  }
  assert.equal(validateForm('cancelTask', {...valid, taskId: '101'}).data.taskId, 101)
})


test('all dropdown fields use the declared z.enum schemas', () => {
  let count = 0
  for (const [action, form] of Object.entries(FORM_SCHEMAS)) {
    for (const [name, field] of Object.entries(form.fields)) {
      if (field.type !== 'enum') continue
      count++
      assert.ok(field.schema instanceof z.ZodEnum, `${action}.${name}`)
      assert.deepEqual(field.options, field.schema.options)
      assert.equal(ZOD_SCHEMAS[action].shape[name], field.schema)
    }
  }
  assert.equal(count, 10)
})
