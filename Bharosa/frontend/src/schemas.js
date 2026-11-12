// Frontend Zod validation for all 9 forms (no z.object). Backend performs its own checks.
// Every field has its own Zod rule (no z.object). validateForm() checks each field one by one.
import { z } from 'zod'

// ---- Field builders: { label, schema } ----
// `label` is used in the error messages. `schema` is the Zod rule.

const text = (label, min, max) => ({
  label,
  schema: z.string({ required_error: `${label} is required.` })
    .trim()
    .min(min, `${label} is too short (minimum ${min}).`)
    .max(max, `${label} is too long (maximum ${max}).`),
})

// Browser inputs give strings, so z.coerce.number() turns "1500" into 1500.
const number = (label, max) => ({
  label,
  schema: z.coerce.number({ invalid_type_error: `${label} must be a number.` })
    .int(`${label} must be a whole number.`)
    .min(1, `${label} must be at least 1.`)
    .max(max, `${label} must be at most ${max}.`),
})

const choice = (label, options) => ({
  label,
  schema: z.enum(options, { errorMap: () => ({ message: `Please select ${label}.` }) }),
})

const confirm = (label) => ({
  label,
  schema: z.boolean({ required_error: 'Please confirm before continuing.' })
    .refine((checked) => checked, 'Please confirm before continuing.'),
})

const email = (label) => ({
  label,
  schema: z.string({ required_error: `${label} is required.` })
    .trim()
    .toLowerCase()
    .email('Enter a valid email address.'),
})

// Not trimmed: spaces can be part of a password.
const password = (label) => ({
  label,
  schema: z.string({ required_error: `${label} is required.` })
    .min(6, `${label} must be at least 6 characters.`)
    .max(100, `${label} is too long (maximum 100).`),
})

// ---- Fixed choices ----
// Categories are fetched from MongoDB, so their options cannot be a fixed enum.
const categoryField = { label: 'Category', schema: z.string().trim().min(1, 'Please select Category.').max(80) }
const cities = ['Abbottabad', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar']
const availability = ['Weekdays', 'Weekends', 'Every day']

// ---- The 9 forms ----
// `role` and `title` are used by the forms list page and the backend reply.
export const FORMS = {
  // Customer
  postTask: {
    role: 'customer', title: 'Post a task',
    fields: {
      title: text('Task title', 3, 100),
      category: categoryField,
      city: choice('City', cities),
      budget: number('Budget (Rs)', 10000000),
      details: text('Details', 10, 1000),
    },
  },
  updateTask: {
    role: 'customer', title: 'Update task',
    fields: {
      taskId: number('Task ID', 999999999),
      budget: number('New budget (Rs)', 10000000),
      status: choice('Status', ['Open', 'Assigned', 'Completed']),
      details: text('Updated details', 10, 1000),
    },
  },
  cancelTask: {
    role: 'customer', title: 'Cancel task',
    fields: {
      taskId: number('Task ID', 999999999),
      reason: choice('Reason', ['Found someone else', 'No longer needed', 'Posted by mistake', 'Other']),
      confirm: confirm('I confirm I want to cancel this task'),
    },
  },

  // Seller
  addService: {
    role: 'seller', title: 'Add service',
    fields: {
      name: text('Service name', 3, 100),
      category: categoryField,
      price: number('Price (Rs)', 10000000),
      availability: choice('Availability', availability),
      description: text('Description', 10, 1000),
    },
  },
  editService: {
    role: 'seller', title: 'Edit service',
    fields: {
      serviceId: number('Service ID', 999999999),
      price: number('New price (Rs)', 10000000),
      availability: choice('Availability', availability),
      description: text('Updated description', 10, 1000),
    },
  },
  removeService: {
    role: 'seller', title: 'Remove service',
    fields: {
      serviceId: number('Service ID', 999999999),
      reason: choice('Reason', ['No longer offered', 'Wrong listing', 'Other']),
      confirm: confirm('I confirm I want to remove this service'),
    },
  },

  // Admin
  addCategory: {
    role: 'admin', title: 'Add category',
    fields: {
      name: text('Category name', 2, 80),
      icon: text('Icon (emoji)', 1, 8),
      description: text('Description', 10, 500),
    },
  },
  editProviderStatus: {
    role: 'admin', title: 'Edit provider status',
    fields: {
      providerId: number('Provider ID', 999999999),
      status: choice('New status', ['Verified', 'Pending', 'Suspended']),
      notes: text('Notes', 5, 1000),
    },
  },
  removeUser: {
    role: 'admin', title: 'Remove user',
    fields: {
      userId: number('User ID', 999999999),
      reason: choice('Reason', ['Fake profile', 'Abuse or complaint', 'User request', 'Other']),
      confirm: confirm('I confirm I want to remove this user'),
    },
  },

  // Login: used by all three login pages. No `role`, so it is never listed on the forms page.
  login: {
    title: 'Login',
    fields: {
      email: email('Email'),
      password: password('Password'),
    },
  },
}

// ---- Validation ----
// Runs each field's own Zod rule. Returns { data } when valid, or { errors } when not.
export function validateForm(action, input) {
  const values = input ?? {}
  const data = {}
  const errors = {}

  for (const [name, field] of Object.entries(FORMS[action].fields)) {
    const result = field.schema.safeParse(values[name])
    if (result.success) data[name] = result.data
    else errors[name] = result.error.issues[0].message
  }

  return Object.keys(errors).length ? { errors } : { data }
}

// Lets React Hook Form use validateForm() (a "custom resolver").
export const formResolver = (action) => async (values) => {
  const { data, errors } = validateForm(action, values)
  if (!errors) return { values: data, errors: {} }

  const rhfErrors = {}
  for (const [name, message] of Object.entries(errors)) rhfErrors[name] = { type: 'validate', message }
  return { values: {}, errors: rhfErrors }
}
