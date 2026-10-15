import {
  availabilities, cities, providerStatuses, taskStatuses,
} from '@contracts/schemas.js'

const text = (name, label, placeholder = '') => ({ name, label, type: 'text', placeholder })
const number = (name, label, placeholder = '') => ({ name, label, type: 'number', placeholder })
const textarea = (name, label, placeholder = '') => ({ name, label, type: 'textarea', placeholder })
const select = (name, label, options) => ({ name, label, type: 'select', options })
const checkbox = (name, label) => ({ name, label, type: 'checkbox' })
const category = () => select('category', 'Category', 'categories')

export const formConfigs = {
  postTask: {
    role: 'Customer', title: 'Post a task', description: 'Tell us what you need done.',
    action: 'Post task', method: 'POST', endpoint: '/api/tasks',
    fields: [
      text('title', 'Task title', 'Fix kitchen tap'), category(), select('city', 'City', cities),
      number('budget', 'Budget (Rs)', '1500'), textarea('details', 'Details', 'Describe the job'),
    ],
  },
  updateTask: {
    role: 'Customer', title: 'Update task', description: 'Change the details of a task you already posted.',
    action: 'Save changes', method: 'PATCH', endpoint: '/api/tasks/update',
    fields: [
      number('taskId', 'Task ID', 'e.g. 101'), number('budget', 'New budget (Rs)', '2000'),
      select('status', 'Status', taskStatuses), textarea('details', 'Updated details', 'What changed?'),
    ],
  },
  cancelTask: {
    role: 'Customer', title: 'Cancel task', description: 'Cancel a task you no longer need.',
    action: 'Cancel task', danger: true, method: 'POST', endpoint: '/api/tasks/cancel',
    fields: [
      number('taskId', 'Task ID', 'e.g. 101'),
      select('reason', 'Reason', ['Found someone else', 'No longer needed', 'Posted by mistake', 'Other']),
      checkbox('confirm', 'I confirm I want to cancel this task'),
    ],
  },
  addService: {
    role: 'Service provider', title: 'Add service', description: 'List a new service on your profile.',
    action: 'Add service', method: 'POST', endpoint: '/api/services',
    fields: [
      text('name', 'Service name', 'Electrical wiring repair'), category(),
      number('price', 'Price (Rs)', '2000'), select('availability', 'Availability', availabilities),
      textarea('description', 'Description', 'Short description of the service'),
    ],
  },
  editService: {
    role: 'Service provider', title: 'Edit service', description: 'Change the price or availability of a listed service.',
    action: 'Save changes', method: 'PATCH', endpoint: '/api/services/update',
    fields: [
      number('serviceId', 'Service ID', 'e.g. 201'), number('price', 'New price (Rs)', '2500'),
      select('availability', 'Availability', availabilities),
      textarea('description', 'Updated description', 'What changed?'),
    ],
  },
  removeService: {
    role: 'Service provider', title: 'Remove service', description: 'Remove a service from your profile.',
    action: 'Remove service', danger: true, method: 'POST', endpoint: '/api/services/remove',
    fields: [
      number('serviceId', 'Service ID', 'e.g. 201'),
      select('reason', 'Reason', ['No longer offered', 'Wrong listing', 'Other']),
      checkbox('confirm', 'I confirm I want to remove this service'),
    ],
  },
  addCategory: {
    role: 'Admin', title: 'Add category', description: 'Add a new service category to the directory.',
    action: 'Add category', method: 'POST', endpoint: '/api/categories',
    fields: [
      text('name', 'Category name', 'Painters'), text('icon', 'Icon (emoji)', '🎨'),
      textarea('description', 'Description', 'Short description of the category'),
    ],
  },
  editProviderStatus: {
    role: 'Admin', title: 'Edit provider status', description: 'Update verification status for a provider.',
    action: 'Update status', method: 'PATCH', endpoint: '/api/providers/status',
    fields: [
      number('providerId', 'Provider ID', 'e.g. 2'), select('status', 'New status', providerStatuses),
      textarea('notes', 'Notes', 'Reason for the change'),
    ],
  },
  removeUser: {
    role: 'Admin', title: 'Remove user', description: 'Permanently remove a user account from the demo platform.',
    action: 'Remove user', danger: true, method: 'POST', endpoint: '/api/users/remove',
    fields: [
      number('userId', 'User ID', 'e.g. 3'),
      select('reason', 'Reason', ['Fake profile', 'Abuse or complaint', 'User request', 'Other']),
      checkbox('confirm', 'I confirm I want to remove this user'),
    ],
  },
}
