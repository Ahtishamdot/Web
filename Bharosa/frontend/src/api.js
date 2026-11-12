import axios from 'axios';

const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const loginUser = (email, password, role) => api.post('/login', { email, password, role });
export const logoutUser = () => api.post('/logout');

// Same function for all nine existing forms. The HTTP verb matches the operation.
export async function submitForm(action, data) {
  switch (action) {
    case 'postTask': return api.post('/tasks', data);
    case 'updateTask': return api.put(`/tasks/${data.taskId}`, data);
    case 'cancelTask': return api.delete(`/tasks/${data.taskId}`, { data });
    case 'addService': return api.post('/services', data);
    case 'editService': return api.put(`/services/${data.serviceId}`, data);
    case 'removeService': return api.delete(`/services/${data.serviceId}`, { data });
    case 'addCategory': return api.post('/categories', data);
    case 'editProviderStatus': return api.put(`/users/${data.providerId}/status`, data);
    case 'removeUser': return api.delete(`/users/${data.userId}`, { data });
    default: throw new Error(`Unknown form action: ${action}`);
  }
}

const ALLOWED = ['tasks', 'services', 'categories', 'users'];
function resourcePath(resource) {
  if (!ALLOWED.includes(resource)) throw new Error('Unknown resource');
  return `/${resource}`;
}
export const getRecords = resource => api.get(resourcePath(resource));
export const getRecord = (resource, id) => api.get(`${resourcePath(resource)}/${id}`);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = id => api.delete(`/categories/${id}`);
