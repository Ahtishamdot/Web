import test from 'node:test'
import assert from 'node:assert/strict'
import { FORM_SCHEMAS, FIELD_SCHEMAS, validateForm, formResolver } from '../src/validation/schemas.js'
import { loginRoleSchema, validateLogin, loginResolver } from '../src/auth/loginSchema.js'
import { z } from 'zod'

test('Zod schemas exist for all 9 stakeholder forms', () => {
  assert.equal(Object.keys(FORM_SCHEMAS).length, 9)
  assert.deepEqual(Object.keys(FORM_SCHEMAS).sort(), Object.keys(FIELD_SCHEMAS).sort())
})

test('all stakeholder fields reject blank values', () => {
  for (const [name, form] of Object.entries(FORM_SCHEMAS)) {
    const blank = Object.fromEntries(Object.keys(form.fields).map((field) => [field, '']))
    assert.equal(validateForm(name, blank).valid, false, name)
  }
})

test('proper integer, enum, string and checkbox validation', () => {
  const data = { serviceId: '201', price: '2500', availability: 'Weekdays', description: '  A detailed new description  ' }
  const result = validateForm('editService', data)
  assert.equal(result.valid, true)
  assert.equal(result.data.price, 2500)
  assert.equal(result.data.serviceId, 201)
  assert.equal(result.data.description, 'A detailed new description')
  assert.equal(validateForm('editService', { ...data, price: '2.5' }).valid, false)
  assert.equal(validateForm('editService', { ...data, availability: 'Sometimes' }).valid, false)
  assert.equal(validateForm('cancelTask', { taskId: 12, reason: 'Other', confirm: false }).valid, false)
})

test('login role is a strict Zod enum', () => {
  for (const role of ['customer', 'seller', 'admin']) {
    assert.equal(validateLogin({ role }).success, true)
  }
  for (const role of ['', 'visitor', 1, null]) {
    assert.equal(validateLogin({ role }).success, false)
  }
  assert.equal(validateLogin({ role: 'admin', isSuperuser: true }).success, false)
})


test('every dropdown uses a native Zod enum schema', () => {
  let count = 0
  for (const [action, form] of Object.entries(FORM_SCHEMAS)) {
    for (const [name, field] of Object.entries(form.fields)) {
      if (field.type !== 'enum') continue
      count++
      assert.ok(field.schema instanceof z.ZodEnum, `${action}.${name}`)
      assert.deepEqual(field.options, field.schema.options, `${action}.${name}`)
      assert.equal(FIELD_SCHEMAS[action][name], field.schema, `${action}.${name} reuses the enum`)
    }
  }
  assert.equal(count, 10)
})

test('custom React Hook Form resolver reports field errors without a Zod object schema', async () => {
  const resolver = formResolver('cancelTask')
  const invalid = await resolver({ taskId: '', reason: 'Other', confirm: false })
  assert.deepEqual(invalid.values, {})
  assert.ok(invalid.errors.taskId.message)
  assert.ok(invalid.errors.confirm.message)
  const valid = await resolver({ taskId: '12', reason: 'Other', confirm: true })
  assert.equal(valid.values.taskId, 12)
  assert.deepEqual(valid.errors, {})
})

test('login field validator and resolver use z.enum directly', async () => {
  assert.ok(loginRoleSchema instanceof z.ZodEnum)
  const valid = await loginResolver({ role: 'admin' })
  assert.equal(valid.values.role, 'admin')
  const invalid = await loginResolver({ role: 'visitor' })
  assert.ok(invalid.errors.role.message)
})
