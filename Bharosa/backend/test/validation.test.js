import test from 'node:test'
import assert from 'node:assert/strict'
import { formSchemas, validateForm } from '../shared/schemas.js'

const fixtures = {
  postTask: { title: 'Fix tap', category: 'Plumbers', city: 'Abbottabad', budget: 1500, details: 'Fix the kitchen tap.' },
  updateTask: { taskId: 101, budget: 2000, status: 'Assigned', details: 'Please visit tomorrow.' },
  cancelTask: { taskId: 101, reason: 'No longer needed', confirm: true },
  addService: { name: 'Repair kitchen tap', category: 'Plumbers', price: 2000, availability: 'Weekdays', description: 'I can fix kitchen taps.' },
  editService: { serviceId: 201, price: 2300, availability: 'Weekends', description: 'New service description.' },
  removeService: { serviceId: 201, reason: 'Wrong listing', confirm: true },
  addCategory: { name: 'Gardening', icon: '🌱', description: 'Garden and lawn services.' },
  editProviderStatus: { providerId: 2, status: 'Suspended', notes: 'Verification requires review.' },
  removeUser: { userId: 3, reason: 'Fake profile', confirm: true },
}

for (const [name, valid] of Object.entries(fixtures)) {
  test(`${name}: accepts correct field types and values`, () => {
    const result = validateForm(name, valid)
    assert.equal(result.success, true, JSON.stringify(result.errors))
    assert.deepEqual(result.data, valid)
  })
  for (const field of Object.keys(valid)) {
    test(`${name}: rejects missing ${field}`, () => {
      const value = { ...valid }
      delete value[field]
      const result = validateForm(name, value)
      assert.equal(result.success, false)
      assert.ok(result.errors[field])
    })
  }
  test(`${name}: rejects additional keys`, () => {
    const result = validateForm(name, { ...valid, isAdmin: true })
    assert.equal(result.success, false)
    assert.equal(result.errors.isAdmin, 'Unexpected field.')
  })
}

test('rejects numeric strings, decimals, negative numbers and zero', () => {
  for (const value of ['1500', 2.5, -2, 0, NaN, Infinity]) {
    assert.equal(validateForm('postTask', { ...fixtures.postTask, budget: value }).success, false)
  }
})

test('rejects unknown enum values and unconfirmed actions', () => {
  assert.ok(validateForm('postTask', { ...fixtures.postTask, city: 'Not A City' }).errors.city)
  assert.ok(validateForm('editService', { ...fixtures.editService, availability: 'Somewhere' }).errors.availability)
  assert.ok(validateForm('removeUser', { ...fixtures.removeUser, confirm: 'true' }).errors.confirm)
  assert.ok(validateForm('cancelTask', { ...fixtures.cancelTask, confirm: false }).errors.confirm)
})

test('trims strings, rejects blanks/overlong strings and invalid emoji', () => {
  assert.equal(validateForm('postTask', { ...fixtures.postTask, title: '  Fix tap  ' }).data.title, 'Fix tap')
  assert.ok(validateForm('postTask', { ...fixtures.postTask, details: '   ' }).errors.details)
  assert.ok(validateForm('addCategory', { ...fixtures.addCategory, icon: 'abc' }).errors.icon)
  assert.ok(validateForm('postTask', { ...fixtures.postTask, title: 'x'.repeat(101) }).errors.title)
})

test('all nine schemas exist and contain typed properties', () => {
  assert.equal(Object.keys(formSchemas).length, 9)
  for (const contract of Object.values(formSchemas)) {
    assert.equal(contract.type, 'object')
    assert.equal(contract.additionalProperties, false)
    assert.deepEqual(contract.required, Object.keys(contract.properties))
    for (const rule of Object.values(contract.properties)) assert.ok(['string', 'integer', 'boolean'].includes(rule.type))
  }
})

export { fixtures }
