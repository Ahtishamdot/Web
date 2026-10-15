// Keep this file identical in frontend/src/validation and backend/src.
// Zod is the source of truth for runtime types, constraints and error messages.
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


// Strict, reusable Zod schemas. Numeric browser fields are converted only from
// non-empty digit strings; the validated values are real numbers in JSON.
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
  if (field.type === 'enum') {
    // Use the exact enum declared for this form field; never rebuild it as z.string().
    return field.schema
  }
  if (field.type === 'boolean') {
    const rule = z.boolean({ required_error: 'Please confirm before continuing.', invalid_type_error: 'Please confirm before continuing.' })
    return field.mustBeTrue ? rule.refine((checked) => checked, 'Please confirm before continuing.') : rule
  }
  throw new Error(`Unknown field type: ${field.type}`)
}

export const ZOD_SCHEMAS = Object.fromEntries(
  Object.entries(FORM_SCHEMAS).map(([action, form]) => [
    action,
    z.object(Object.fromEntries(
      Object.entries(form.fields).map(([name, field]) => [name, fieldToZod(field)]),
    )).strict(),
  ]),
)

// Convert Zod issues to field-specific messages for the API and UI.
export function getFieldErrors(error) {
  const errors = {}
  for (const issue of error.issues) {
    if (issue.code === 'unrecognized_keys') {
      for (const key of issue.keys) errors[key] = 'Unexpected field.'
      continue
    }
    const name = issue.path[0] ?? 'form'
    if (!errors[name]) errors[name] = issue.message
  }
  return errors
}

export function validateForm(action, payload) {
  const schema = ZOD_SCHEMAS[action]
  if (!schema) return { valid: false, data: null, errors: { form: 'Unknown form.' } }
  const result = schema.safeParse(payload)
  if (!result.success) return { valid: false, data: null, errors: getFieldErrors(result.error) }
  return { valid: true, errors: {}, data: result.data }
}
