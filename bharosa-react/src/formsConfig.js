// Demo config for the 3 stakeholders: 3 CRUD forms (Create / Update / Delete) + 1 table (View) each.
// No backend - forms only log to the console and tables use dummy data.
// field types: text | email | tel | number | date | select | textarea | radio | checkboxes | consent

const CITIES = ['Abbottabad', 'Islamabad', 'Rawalpindi', 'Other']
const CATEGORIES = ['Maids & cleaners', 'Electricians', 'Plumbers', 'Tutors', 'Cooks', 'Drivers']

export const stakeholders = [
  // ---------------------------------------------------------------- CUSTOMER
  {
    id: 'customer',
    label: 'Customer',
    icon: '🏠',
    blurb: 'Post tasks and manage your own requests.',
    table: {
      title: 'My tasks',
      columns: ['ID', 'Task', 'Category', 'Budget (PKR)', 'Status'],
      rows: [
        ['TSK-101', 'Fix kitchen tap', 'Plumbers', '1,500', 'Open'],
        ['TSK-102', 'Deep clean 3-bed house', 'Maids & cleaners', '4,000', 'Assigned'],
        ['TSK-103', 'Math tutor for O-levels', 'Tutors', '8,000', 'Completed'],
      ],
    },
    forms: [
      {
        id: 'post-task',
        label: 'Post a task',
        title: 'Post a task (Create)',
        description: 'Tell us what you need done.',
        submitLabel: 'Post task',
        success: 'Task posted (demo).',
        fields: [
          { name: 'title', label: 'Task title', type: 'text', required: true, col: 6 },
          { name: 'category', label: 'Category', type: 'select', options: CATEGORIES, required: true, col: 6 },
          { name: 'city', label: 'City', type: 'select', options: CITIES, required: true, col: 6 },
          { name: 'budget', label: 'Budget (PKR)', type: 'number', min: 0, col: 6 },
          { name: 'details', label: 'Details', type: 'textarea', required: true },
        ],
      },
      {
        id: 'update-task',
        label: 'Update a task',
        title: 'Update a task (Update)',
        description: 'Change the details of a task you already posted.',
        submitLabel: 'Save changes',
        success: 'Task updated (demo).',
        fields: [
          { name: 'taskId', label: 'Task', type: 'select', options: ['TSK-101', 'TSK-102', 'TSK-103'], required: true, col: 6 },
          { name: 'budget', label: 'New budget (PKR)', type: 'number', min: 0, col: 6 },
          { name: 'status', label: 'Status', type: 'select', options: ['Open', 'Assigned', 'Completed'], required: true, col: 6 },
          { name: 'details', label: 'Updated details', type: 'textarea' },
        ],
      },
      {
        id: 'cancel-task',
        label: 'Cancel a task',
        title: 'Cancel a task (Delete)',
        description: 'Remove a task you no longer need.',
        submitLabel: 'Delete task',
        success: 'Task deleted (demo).',
        fields: [
          { name: 'taskId', label: 'Task', type: 'select', options: ['TSK-101', 'TSK-102', 'TSK-103'], required: true, col: 6 },
          { name: 'reason', label: 'Reason', type: 'select', options: ['Found someone else', 'No longer needed', 'Other'], required: true, col: 6 },
          { name: 'confirm', label: 'I understand this cannot be undone', type: 'consent', required: true },
        ],
      },
    ],
  },

  // -------------------------------------------------------- SERVICE PROVIDER
  {
    id: 'provider',
    label: 'Service provider',
    icon: '🛠️',
    blurb: 'Manage the services you offer.',
    table: {
      title: 'My services',
      columns: ['ID', 'Service', 'Category', 'Price (PKR)', 'Availability'],
      rows: [
        ['SRV-201', 'Electrical wiring repair', 'Electricians', '2,000', 'Weekdays'],
        ['SRV-202', 'Fan installation', 'Electricians', '800', 'Every day'],
        ['SRV-203', 'Full house rewiring', 'Electricians', '25,000', 'Weekends'],
      ],
    },
    forms: [
      {
        id: 'add-service',
        label: 'Add a service',
        title: 'Add a service (Create)',
        description: 'List a new service on your profile.',
        submitLabel: 'Add service',
        success: 'Service added (demo).',
        fields: [
          { name: 'name', label: 'Service name', type: 'text', required: true, col: 6 },
          { name: 'category', label: 'Category', type: 'select', options: CATEGORIES, required: true, col: 6 },
          { name: 'price', label: 'Price (PKR)', type: 'number', min: 0, required: true, col: 6 },
          { name: 'availability', label: 'Availability', type: 'select', options: ['Weekdays', 'Weekends', 'Every day'], required: true, col: 6 },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
      {
        id: 'update-service',
        label: 'Update a service',
        title: 'Update a service (Update)',
        description: 'Change the price or availability of a listed service.',
        submitLabel: 'Save changes',
        success: 'Service updated (demo).',
        fields: [
          { name: 'serviceId', label: 'Service', type: 'select', options: ['SRV-201', 'SRV-202', 'SRV-203'], required: true, col: 6 },
          { name: 'price', label: 'New price (PKR)', type: 'number', min: 0, col: 6 },
          { name: 'availability', label: 'Availability', type: 'select', options: ['Weekdays', 'Weekends', 'Every day'], col: 6 },
          { name: 'description', label: 'Updated description', type: 'textarea' },
        ],
      },
      {
        id: 'delete-service',
        label: 'Delete a service',
        title: 'Delete a service (Delete)',
        description: 'Remove a service from your profile.',
        submitLabel: 'Delete service',
        success: 'Service deleted (demo).',
        fields: [
          { name: 'serviceId', label: 'Service', type: 'select', options: ['SRV-201', 'SRV-202', 'SRV-203'], required: true, col: 6 },
          { name: 'reason', label: 'Reason', type: 'select', options: ['No longer offered', 'Wrong listing', 'Other'], required: true, col: 6 },
          { name: 'confirm', label: 'I understand this cannot be undone', type: 'consent', required: true },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------- ADMIN
  {
    id: 'admin',
    label: 'Admin',
    icon: '🛡️',
    blurb: 'Manage categories, providers and users.',
    table: {
      title: 'All users',
      columns: ['ID', 'Name', 'Role', 'City', 'Status'],
      rows: [
        ['USR-001', 'Ayesha Khan', 'Customer', 'Islamabad', 'Active'],
        ['USR-002', 'Imran Ali', 'Service provider', 'Abbottabad', 'Verified'],
        ['USR-003', 'Bilal Ahmed', 'Service provider', 'Rawalpindi', 'Pending'],
      ],
    },
    forms: [
      {
        id: 'add-category',
        label: 'Add a category',
        title: 'Add a category (Create)',
        description: 'Add a new service category to the directory.',
        submitLabel: 'Add category',
        success: 'Category added (demo).',
        fields: [
          { name: 'name', label: 'Category name', type: 'text', required: true, col: 6 },
          { name: 'icon', label: 'Icon (emoji)', type: 'text', col: 6 },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
      {
        id: 'update-provider',
        label: 'Update provider status',
        title: 'Update provider status (Update)',
        description: 'Verify, suspend or mark a provider as pending.',
        submitLabel: 'Update status',
        success: 'Provider status updated (demo).',
        fields: [
          { name: 'userId', label: 'Provider', type: 'select', options: ['USR-002', 'USR-003'], required: true, col: 6 },
          { name: 'status', label: 'New status', type: 'select', options: ['Verified', 'Pending', 'Suspended'], required: true, col: 6 },
          { name: 'notes', label: 'Notes', type: 'textarea' },
        ],
      },
      {
        id: 'delete-user',
        label: 'Delete a user',
        title: 'Delete a user (Delete)',
        description: 'Permanently remove a user account.',
        submitLabel: 'Delete user',
        success: 'User deleted (demo).',
        fields: [
          { name: 'userId', label: 'User', type: 'select', options: ['USR-001', 'USR-002', 'USR-003'], required: true, col: 6 },
          { name: 'reason', label: 'Reason', type: 'select', options: ['Fake profile', 'Abuse / complaint', 'User request'], required: true, col: 6 },
          { name: 'confirm', label: 'I understand this cannot be undone', type: 'consent', required: true },
        ],
      },
    ],
  },
]
