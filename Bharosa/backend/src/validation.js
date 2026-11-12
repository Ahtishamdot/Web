// Simple backend checks. Frontend uses Zod, while the server checks requests again.
// This deliberately avoids duplicating the frontend Zod schema files.
const CITIES = ['Abbottabad', 'Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar'];
const AVAILABILITY = ['Weekdays', 'Weekends', 'Every day'];
const STATUS = ['Open', 'Assigned', 'Completed'];
const PROVIDER_STATUS = ['Verified', 'Pending', 'Suspended'];
const CANCELLATION = ['Found someone else', 'No longer needed', 'Posted by mistake', 'Other'];
const SERVICE_REMOVAL = ['No longer offered', 'Wrong listing', 'Other'];
const USER_REMOVAL = ['Fake profile', 'Abuse or complaint', 'User request', 'Other'];

export const ID_LIMIT = 999999999;
export function positiveId(raw) {
  const id = Number(raw);
  return Number.isSafeInteger(id) && id >= 1 && id <= ID_LIMIT ? id : null;
}

export const RULES = {
  postTask: { title: ['text', 3, 100], category: ['text', 1, 80], city: ['enum', CITIES], budget: ['int', 10000000], details: ['text', 10, 1000] },
  updateTask: { taskId: ['int', ID_LIMIT], budget: ['int', 10000000], status: ['enum', STATUS], details: ['text', 10, 1000] },
  cancelTask: { taskId: ['int', ID_LIMIT], reason: ['enum', CANCELLATION], confirm: ['true'] },
  addService: { name: ['text', 3, 100], category: ['text', 1, 80], price: ['int', 10000000], availability: ['enum', AVAILABILITY], description: ['text', 10, 1000] },
  editService: { serviceId: ['int', ID_LIMIT], price: ['int', 10000000], availability: ['enum', AVAILABILITY], description: ['text', 10, 1000] },
  removeService: { serviceId: ['int', ID_LIMIT], reason: ['enum', SERVICE_REMOVAL], confirm: ['true'] },
  addCategory: { name: ['text', 2, 80], icon: ['text', 1, 16], description: ['text', 10, 500] },
  editProviderStatus: { providerId: ['int', ID_LIMIT], status: ['enum', PROVIDER_STATUS], notes: ['text', 5, 1000] },
  removeUser: { userId: ['int', ID_LIMIT], reason: ['enum', USER_REMOVAL], confirm: ['true'] },
};

export function validateAction(action, body) {
  const fields = RULES[action];
  if (!fields || !body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: { _form: 'Invalid request.' } };
  }
  const data = {};
  const errors = {};
  for (const [field, [kind, a, b]] of Object.entries(fields)) {
    const raw = body[field];
    if (kind === 'text' && typeof raw === 'string' && raw.trim().length >= a && raw.trim().length <= b) data[field] = raw.trim();
    else if (kind === 'enum' && a.includes(raw)) data[field] = raw;
    else if (kind === 'int' && Number.isSafeInteger(raw) && raw >= 1 && raw <= a) data[field] = raw;
    else if (kind === 'true' && raw === true) data[field] = true;
    else errors[field] = `Please enter a valid ${field}.`;
  }
  return Object.keys(errors).length ? { errors } : { data };
}
