// Keep this file identical in frontend/src/validation and backend/src.
// Each field has a Zod validator. Form structures are checked by plain functions,
// using only field-level Zod rules and plain functions.
import { z } from 'zod'
// These fixed-value fields use real Zod enums, not plain strings or custom choice validation.
const categoryEnum = z.enum(['Maids & cleaners', 'Electricians', 'Plumbers', 'Tutors', 'Cooks', 'Drivers'])
const availabilityEnum = z.enum(['Weekdays', 'Weekends', 'Every day'])
const taskReasonEnum = z.enum(['Found someone else', 'No longer needed', 'Posted by mistake', 'Other'])
const serviceReasonEnum = z.enum(['No longer offered', 'Wrong listing', 'Other'])
const userReasonEnum = z.enum(['Fake profile', 'Abuse or complaint', 'User request', 'Other'])

const string = (label, min = 2, max = 500, other = {}) => ({ type: 'string', label, min, max, ...other })
const integer = (label, max = 10000000, other = {}) => ({ type: 'integer', label, min: 1, max, ...other })
// Keep field metadata so FormPage can still render a <select> for each Zod enum.
const enumField = (label, schema) => ({ type: 'enum', label, options: schema.options, schema })
const confirmation = (label) => ({ type: 'boolean', label, mustBeTrue: true })

export const FORM_SCHEMAS = {
  postTask: {
    role: 'customer', title: 'Post a task', description: 'Tell us what you need done.', button: 'Post task',
    fields: {
      title: string('Task title', 3, 100, { placeholder: 'Fix kitchen tap' }),
      category: enumField('Category', categoryEnum),
      city: enumField('City', z.enum(['Abbottabad', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar'])),
      budget: integer('Budget (Rs)', 10000000, { placeholder: '1500' }),
      details: string('Details', 10, 1000, { control: 'textarea', placeholder: 'Describe the job' }),
    },
  },
  updateTask: {
    role: 'customer', title: 'Update task', description: 'Change the details of a task you already posted.', button: 'Save changes',
    fields: {
      taskId: integer('Task ID', 999999999, { placeholder: '101' }),
      budget: integer('New budget (Rs)', 10000000, { placeholder: '2000' }),
      status: enumField('Status', z.enum(['Open', 'Assigned', 'Completed'])),
      details: string('Updated details', 10, 1000, { control: 'textarea', placeholder: 'What changed?' }),
    },
  },
  cancelTask: {
    role: 'customer', title: 'Cancel task', description: 'Cancel a task you no longer need.', button: 'Cancel task', destructive: true,
    fields: {
      taskId: integer('Task ID', 999999999, { placeholder: '101' }),
      reason: enumField('Reason', taskReasonEnum),
      confirm: confirmation('I confirm I want to cancel this task'),
    },
  },
  addService: {
    role: 'seller', title: 'Add service', description: 'List a new service on your profile.', button: 'Add service',
    fields: {
      name: string('Service name', 3, 100, { placeholder: 'Electrical wiring repair' }),
      category: enumField('Category', categoryEnum),
      price: integer('Price (Rs)', 10000000, { placeholder: '2000' }),
      availability: enumField('Availability', availabilityEnum),
      description: string('Description', 10, 1000, { control: 'textarea', placeholder: 'Short description of the service' }),
    },
  },
  editService: {
    role: 'seller', title: 'Edit service', description: 'Change the price or availability of a listed service.', button: 'Save changes',
    fields: {
      serviceId: integer('Service ID', 999999999, { placeholder: '201' }),
      price: integer('New price (Rs)', 10000000, { placeholder: '2500' }),
      availability: enumField('Availability', availabilityEnum),
      description: string('Updated description', 10, 1000, { control: 'textarea', placeholder: 'What changed?' }),
    },
  },
  removeService: {
    role: 'seller', title: 'Remove service', description: 'Remove a service from your profile.', button: 'Remove service', destructive: true,
    fields: {
      serviceId: integer('Service ID', 999999999, { placeholder: '201' }),
      reason: enumField('Reason', serviceReasonEnum),
      confirm: confirmation('I confirm I want to remove this service'),
    },
  },
  addCategory: {
    role: 'admin', title: 'Add category', description: 'Add a new service category to the directory.', button: 'Add category',
    fields: {
      name: string('Category name', 2, 80, { placeholder: 'Painters' }),
      icon: string('Icon (emoji)', 1, 8, { placeholder: '🎨' }),
      description: string('Description', 10, 500, { control: 'textarea', placeholder: 'Short description of the category' }),
    },
  },
  editProviderStatus: {
    role: 'admin', title: 'Edit provider status', description: 'Verify, suspend, or mark a provider as pending.', button: 'Update status',
    fields: {
      providerId: integer('Provider ID', 999999999, { placeholder: '2' }),
      status: enumField('New status', z.enum(['Verified', 'Pending', 'Suspended'])),
      notes: string('Notes', 5, 1000, { control: 'textarea', placeholder: 'Reason for the change' }),
    },
  },
  removeUser: {
    role: 'admin', title: 'Remove user', description: 'Remove a user account from the platform.', button: 'Remove user', destructive: true,
    fields: {
      userId: integer('User ID', 999999999, { placeholder: '3' }),
      reason: enumField('Reason', userReasonEnum),
      confirm: confirmation('I confirm I want to remove this user'),
    },
  },
}


// Individual, reusable Zod field validators:
// the form itself is validated by the simple validateForm() function below.
export function fieldToZod(field) {
  if (field.type === 'string') {
    return z.string({ required_error: `${field.label} is required.`, invalid_type_error: `${field.label} must be text.` })
      .trim()
      .min(field.min, `${field.label} must be at least ${field.min} characters.`)
      .max(field.max, `${field.label} must be at most ${field.max} characters.`)
  }
  if (field.type === 'integer') {
    return z.preprocess(
      (input) => typeof input === 'string' && /^\d+$/.test(input) ? Number(input) : input,
      z.number({ required_error: `${field.label} is required.`, invalid_type_error: `${field.label} must be a whole number.` })
        .int(`${field.label} must be a whole number.`)
        .safe(`${field.label} must be a safe integer.`)
        .min(field.min, `${field.label} must be at least ${field.min}.`)
        .max(field.max, `${field.label} must be at most ${field.max}.`),
    )
  }
  if (field.type === 'enum') return field.schema
  if (field.type === 'boolean') {
    const rule = z.boolean({ required_error: 'Please confirm before continuing.', invalid_type_error: 'Please confirm before continuing.' })
    return field.mustBeTrue ? rule.refine((checked) => checked, 'Please confirm before continuing.') : rule
  }
  throw new Error(`Unknown field type: ${field.type}`)
}

// Keyed field validators, not Zod object schemas.
export const FIELD_SCHEMAS = Object.fromEntries(
  Object.entries(FORM_SCHEMAS).map(([action, form]) => [
    action,
    Object.fromEntries(Object.entries(form.fields).map(([name, field]) => [name, fieldToZod(field)])),
  ]),
)

// Plain JavaScript structure check; reject extra keys just like the old strict schema.
function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function validateForm(action, payload) {
  const fields = FIELD_SCHEMAS[action]
  if (!fields) return { valid: false, data: null, errors: { form: 'Unknown form.' } }
  if (!isRecord(payload)) return { valid: false, data: null, errors: { form: 'Form data must be an object.' } }

  const errors = {}
  const data = {}
  for (const name of Object.keys(payload)) {
    if (!Object.hasOwn(fields, name)) errors[name] = 'Unexpected field.'
  }
  for (const [name, schema] of Object.entries(fields)) {
    const result = schema.safeParse(payload[name])
    if (!result.success) errors[name] = result.error.issues[0]?.message || 'Invalid value.'
    else data[name] = result.data
  }
  if (Object.keys(errors).length) return { valid: false, data: null, errors }
  return { valid: true, errors: {}, data }
}

// React Hook Form supports simple custom resolvers.
// This uses the same field validators as the backend.
export function formResolver(action) {
  return async (values) => {
    const result = validateForm(action, values)
    if (result.valid) return { values: result.data, errors: {} }
    const errors = {}
    for (const [name, message] of Object.entries(result.errors)) {
      errors[name] = { type: 'validate', message }
    }
    return { values: {}, errors }
  }
}
