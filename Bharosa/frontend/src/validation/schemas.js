// Shared contract mirrored in backend/src/schemas.js.
// String, integer, enum and boolean rules are validated in both layers.
const categories = ['Maids & cleaners', 'Electricians', 'Plumbers', 'Tutors', 'Cooks', 'Drivers']
const availability = ['Weekdays', 'Weekends', 'Every day']
const reasonsTask = ['Found someone else', 'No longer needed', 'Posted by mistake', 'Other']
const reasonsService = ['No longer offered', 'Wrong listing', 'Other']
const reasonsUser = ['Fake profile', 'Abuse or complaint', 'User request', 'Other']

const string = (label, min = 2, max = 500, other = {}) => ({ type: 'string', label, min, max, ...other })
const integer = (label, max = 10000000, other = {}) => ({ type: 'integer', label, min: 1, max, ...other })
const choice = (label, options) => ({ type: 'enum', label, options })
const confirmation = (label) => ({ type: 'boolean', label, mustBeTrue: true })

export const FORM_SCHEMAS = {
  postTask: {
    role: 'customer', title: 'Post a task', description: 'Tell us what you need done.', button: 'Post task',
    fields: {
      title: string('Task title', 3, 100, { placeholder: 'Fix kitchen tap' }),
      category: choice('Category', categories),
      city: choice('City', ['Abbottabad', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar']),
      budget: integer('Budget (Rs)', 10000000, { placeholder: '1500' }),
      details: string('Details', 10, 1000, { control: 'textarea', placeholder: 'Describe the job' }),
    },
  },
  updateTask: {
    role: 'customer', title: 'Update task', description: 'Change the details of a task you already posted.', button: 'Save changes',
    fields: {
      taskId: integer('Task ID', 999999999, { placeholder: '101' }),
      budget: integer('New budget (Rs)', 10000000, { placeholder: '2000' }),
      status: choice('Status', ['Open', 'Assigned', 'Completed']),
      details: string('Updated details', 10, 1000, { control: 'textarea', placeholder: 'What changed?' }),
    },
  },
  cancelTask: {
    role: 'customer', title: 'Cancel task', description: 'Cancel a task you no longer need.', button: 'Cancel task', destructive: true,
    fields: {
      taskId: integer('Task ID', 999999999, { placeholder: '101' }),
      reason: choice('Reason', reasonsTask),
      confirm: confirmation('I confirm I want to cancel this task'),
    },
  },
  addService: {
    role: 'seller', title: 'Add service', description: 'List a new service on your profile.', button: 'Add service',
    fields: {
      name: string('Service name', 3, 100, { placeholder: 'Electrical wiring repair' }),
      category: choice('Category', categories),
      price: integer('Price (Rs)', 10000000, { placeholder: '2000' }),
      availability: choice('Availability', availability),
      description: string('Description', 10, 1000, { control: 'textarea', placeholder: 'Short description of the service' }),
    },
  },
  editService: {
    role: 'seller', title: 'Edit service', description: 'Change the price or availability of a listed service.', button: 'Save changes',
    fields: {
      serviceId: integer('Service ID', 999999999, { placeholder: '201' }),
      price: integer('New price (Rs)', 10000000, { placeholder: '2500' }),
      availability: choice('Availability', availability),
      description: string('Updated description', 10, 1000, { control: 'textarea', placeholder: 'What changed?' }),
    },
  },
  removeService: {
    role: 'seller', title: 'Remove service', description: 'Remove a service from your profile.', button: 'Remove service', destructive: true,
    fields: {
      serviceId: integer('Service ID', 999999999, { placeholder: '201' }),
      reason: choice('Reason', reasonsService),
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
      status: choice('New status', ['Verified', 'Pending', 'Suspended']),
      notes: string('Notes', 5, 1000, { control: 'textarea', placeholder: 'Reason for the change' }),
    },
  },
  removeUser: {
    role: 'admin', title: 'Remove user', description: 'Remove a user account from the platform.', button: 'Remove user', destructive: true,
    fields: {
      userId: integer('User ID', 999999999, { placeholder: '3' }),
      reason: choice('Reason', reasonsUser),
      confirm: confirmation('I confirm I want to remove this user'),
    },
  },
}

export function validateForm(action, payload) {
  const schema = FORM_SCHEMAS[action]
  if (!schema) return { valid: false, data: null, errors: { form: 'Unknown form.' } }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, data: null, errors: { form: 'Expected an object.' } }
  }
  const errors = {}
  const data = {}
  for (const key of Object.keys(payload)) {
    if (!Object.hasOwn(schema.fields, key)) errors[key] = 'Unexpected field.'
  }
  for (const [name, field] of Object.entries(schema.fields)) {
    let value = payload[name]
    if (field.type === 'string') {
      if (typeof value !== 'string') { errors[name] = `${field.label} must be text.`; continue }
      value = value.trim()
      const length = [...value].length
      if (length < field.min || length > field.max) errors[name] = `${field.label} must be ${field.min}–${field.max} characters.`
      else data[name] = value
    } else if (field.type === 'integer') {
      // Convert browser number input strings, but reject blanks, decimals, exponent notation and NaN.
      if (typeof value === 'string' && /^\d+$/.test(value)) value = Number(value)
      if (!Number.isSafeInteger(value) || value < field.min || value > field.max) errors[name] = `${field.label} must be a whole number between ${field.min} and ${field.max}.`
      else data[name] = value
    } else if (field.type === 'enum') {
      if (typeof value !== 'string' || !field.options.includes(value)) errors[name] = `Choose a valid ${field.label.toLowerCase()}.`
      else data[name] = value
    } else if (field.type === 'boolean') {
      if (typeof value !== 'boolean' || (field.mustBeTrue && !value)) errors[name] = 'Please confirm before continuing.'
      else data[name] = value
    }
  }
  return { valid: Object.keys(errors).length === 0, errors, data: Object.keys(errors).length === 0 ? data : null }
}
