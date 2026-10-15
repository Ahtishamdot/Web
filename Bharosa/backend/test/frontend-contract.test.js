import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { formSchemas } from '../shared/schemas.js'

// Test the Vite form config against the same contracts, without loading React.
const formsFile = new URL('../../frontend/src/forms/formConfigs.js', import.meta.url)
const contractUrl = new URL('../shared/schemas.js', import.meta.url).href
const source = readFileSync(formsFile, 'utf8').replace("'@contracts/schemas.js'", `'${contractUrl}'`)
const { formConfigs } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)

test('every configured UI form maps exactly to its schema (name and type)', () => {
  assert.deepEqual(Object.keys(formConfigs).sort(), Object.keys(formSchemas).sort())
  for (const [formName, config] of Object.entries(formConfigs)) {
    const definition = formSchemas[formName]
    const fields = config.fields
    assert.deepEqual(fields.map(field => field.name).sort(), Object.keys(definition.properties).sort(), formName)
    for (const field of fields) {
      const spec = definition.properties[field.name]
      const expected = field.type === 'number' ? 'integer' : field.type === 'checkbox' ? 'boolean' : 'string'
      assert.equal(spec.type, expected, `${formName}.${field.name}`)
      if (field.type === 'select') {
        if (field.options === 'categories') assert.equal(field.name, 'category')
        else assert.deepEqual(field.options, spec.enum, `${formName}.${field.name} enum mismatch`)
      }
    }
    assert.ok(config.endpoint.startsWith('/api/'))
    assert.ok(['POST', 'PATCH'].includes(config.method))
  }
})

test('form wrapper files match the nine form configuration keys', () => {
  for (const name of Object.keys(formConfigs)) {
    const componentName = name[0].toUpperCase() + name.slice(1)
    const filePath = new URL(`../../frontend/src/forms/${componentName}.jsx`, import.meta.url)
    const text = readFileSync(fileURLToPath(filePath), 'utf8')
    assert.ok(text.includes(`formName="${name}"`), `${componentName} is not wired`)
  }
})
