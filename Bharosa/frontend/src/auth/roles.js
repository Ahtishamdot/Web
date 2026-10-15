export const ROLE_LABELS = { admin: 'Admin', customer: 'Customer', seller: 'Seller' }

export const ROLE_PAGES = {
  customer: [
    { to: '/forms/post-task', label: 'Post a task', type: 'form' },
    { to: '/forms/update-task', label: 'Update task', type: 'form' },
    { to: '/forms/cancel-task', label: 'Cancel task', type: 'form' },
    { to: '/tables/my-tasks', label: 'My tasks', type: 'table' },
  ],
  seller: [
    { to: '/forms/add-service', label: 'Add service', type: 'form' },
    { to: '/forms/edit-service', label: 'Edit service', type: 'form' },
    { to: '/forms/remove-service', label: 'Remove service', type: 'form' },
    { to: '/tables/my-services', label: 'My services', type: 'table' },
  ],
  admin: [
    { to: '/forms/add-category', label: 'Add category', type: 'form' },
    { to: '/forms/edit-provider-status', label: 'Edit provider status', type: 'form' },
    { to: '/forms/remove-user', label: 'Remove user', type: 'form' },
    { to: '/tables/users', label: 'All users', type: 'table' },
  ],
}

export const ROUTE_ROLES = Object.fromEntries(
  Object.entries(ROLE_PAGES).flatMap(([role, pages]) => pages.map(({ to }) => [to, role])),
)
