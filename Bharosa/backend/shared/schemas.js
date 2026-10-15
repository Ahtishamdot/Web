/**
 * Shared form schemas (JSON-Schema-like subset) used by BOTH React and the API.
 * `validateForm` below enforces the declared types without loose coercion.
 * This module deliberately has no runtime dependencies.
 */
export const initialCategories = [
  'Maids & cleaners', 'Electricians', 'Plumbers', 'Tutors',
  'Cooks', 'Drivers', 'AC technicians', 'Painters'
]
export const cities = [
  'Abbottabad', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar'
]
export const availabilities = ['Weekdays', 'Weekends', 'Every day']
export const taskStatuses = ['Open', 'Assigned', 'Completed']
export const providerStatuses = ['Verified', 'Pending', 'Suspended']

const string = (minLength, maxLength) => ({ type: 'string', minLength, maxLength })
const integer = (minimum = 1, maximum = 100000000) => ({ type: 'integer', minimum, maximum })
const choice = (values) => ({ type: 'string', enum: values })
const confirmation = { type: 'boolean', const: true }
const amount = integer(1, 100000000)
const id = integer(1, 2147483647)
const details = string(10, 1000)
const description = string(10, 500)
const category = string(1, 60) // User-created categories must remain possible.

const schema = (properties) => ({
  type: 'object',
  additionalProperties: false,
  required: Object.keys(properties),
  properties,
})

export const formSchemas = {
  postTask: schema({
    title: string(3, 100), category, city: choice(cities), budget: amount, details,
  }),
  updateTask: schema({
    taskId: id, budget: amount, status: choice(taskStatuses), details,
  }),
  cancelTask: schema({
    taskId: id,
    reason: choice(['Found someone else', 'No longer needed', 'Posted by mistake', 'Other']),
    confirm: confirmation,
  }),
  addService: schema({
    name: string(3, 100), category, price: amount,
    availability: choice(availabilities), description,
  }),
  editService: schema({
    serviceId: id, price: amount, availability: choice(availabilities), description,
  }),
  removeService: schema({
    serviceId: id,
    reason: choice(['No longer offered', 'Wrong listing', 'Other']),
    confirm: confirmation,
  }),
  addCategory: schema({
    name: string(3, 60),
    icon: { type: 'string', minLength: 1, maxLength: 16, format: 'emoji' },
    description,
  }),
  editProviderStatus: schema({
    providerId: id, status: choice(providerStatuses), notes: string(10, 500),
  }),
  removeUser: schema({
    userId: id,
    reason: choice(['Fake profile', 'Abuse or complaint', 'User request', 'Other']),
    confirm: confirmation,
  }),
}

/**
 * @param {keyof typeof formSchemas} formName
 * @param {unknown} input - Numbers must already be JS numbers and confirmations booleans.
 * @returns {{success: boolean, data: Record<string, unknown> | null, errors: Record<string, string>}}
 */
export function validateForm(formName, input) {
  const definition = formSchemas[formName]
  if (!definition) return { success: false, data: null, errors: { form: 'Unknown form schema.' } }
  if (input === null || Array.isArray(input) || typeof input !== 'object') {
    return { success: false, data: null, errors: { form: 'Expected an object of fields.' } }
  }

  const data = {}
  const errors = {}
  for (const field of Object.keys(input)) {
    if (!Object.hasOwn(definition.properties, field)) {
      errors[field] = 'Unexpected field.'
    }
  }

  for (const [field, rule] of Object.entries(definition.properties)) {
    const value = input[field]
    if (rule.type === 'string') {
      if (typeof value !== 'string') {
        errors[field] = 'This field must be text.'
        continue
      }
      const clean = value.trim()
      if (clean.length < (rule.minLength ?? 0)) {
        errors[field] = `Enter at least ${rule.minLength} character${rule.minLength === 1 ? '' : 's'}.`
      } else if (clean.length > (rule.maxLength ?? Infinity)) {
        errors[field] = `Use no more than ${rule.maxLength} characters.`
      } else if (rule.enum && !rule.enum.includes(clean)) {
        errors[field] = 'Select a valid option.'
      } else if (rule.format === 'emoji' && !/\p{Extended_Pictographic}/u.test(clean)) {
        errors[field] = 'Enter an emoji (for example, 🎨).'
      } else {
        data[field] = clean
      }
    } else if (rule.type === 'integer') {
      if (typeof value !== 'number' || !Number.isSafeInteger(value)) {
        errors[field] = 'Enter a whole number.'
      } else if (value < rule.minimum || value > rule.maximum) {
        errors[field] = `Enter a number from ${rule.minimum} to ${rule.maximum}.`
      } else {
        data[field] = value
      }
    } else if (rule.type === 'boolean') {
      if (typeof value !== 'boolean' || value !== rule.const) {
        errors[field] = 'You must confirm this action.'
      } else {
        data[field] = value
      }
    }
  }

  return { success: Object.keys(errors).length === 0, data: Object.keys(errors).length ? null : data, errors }
}
