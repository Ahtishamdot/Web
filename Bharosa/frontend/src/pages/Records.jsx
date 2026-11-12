import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../auth/AuthContext.jsx';
import { getRecords, getRecord, updateCategory, deleteCategory } from '../api.js';
import { formResolver } from '../schemas.js';

function errorText(err) {
  return err.response?.data?.message || err.message || 'Request failed.';
}

const sections = {
  customer: [{ resource: 'tasks', title: 'My tasks', edit: 'updateTask', remove: 'cancelTask', idField: 'taskId' }],
  seller: [{ resource: 'services', title: 'My services', edit: 'editService', remove: 'removeService', idField: 'serviceId' }],
  admin: [
    { resource: 'categories', title: 'Service categories' },
    { resource: 'users', title: 'Demo user profiles', edit: 'editProviderStatus', remove: 'removeUser', idField: 'userId' },
  ],
};

// Same Zod rules as AddCategory.jsx, now used for editing a saved category.
function EditCategory({ record, onSaved, onCancel }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('addCategory'),
    defaultValues: { name: record.name, icon: record.icon, description: record.description },
  });
  const [error, setError] = useState('');
  async function save(values) {
    setError('');
    try {
      await updateCategory(record.id, values);
      onSaved();
    } catch (err) { setError(errorText(err)); }
  }
  return (
    <form onSubmit={handleSubmit(save)} className="border rounded p-3 mb-3" noValidate>
      <h3 className="h6">Edit category #{record.id} (PUT)</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {['name', 'icon', 'description'].map(key => (
        <div className="mb-2" key={key}>
          <label className="form-label text-capitalize" htmlFor={`category-${key}`}>{key}</label>
          <input id={`category-${key}`} className={`form-control ${errors[key] ? 'is-invalid' : ''}`} {...register(key)} />
          <div className="invalid-feedback">{errors[key]?.message}</div>
        </div>
      ))}
      <div className="d-flex gap-2">
        <button className="btn btn-primary" disabled={isSubmitting} type="submit">{isSubmitting ? 'Saving...' : 'Save changes'}</button>
        <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function RecordsSection({ info, role }) {
  const [records, setRecords] = useState([]);
  const [detail, setDetail] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const { resource, title } = info;

  const reload = useCallback(async () => {
    try {
      const { data } = await getRecords(resource);
      setRecords(data.records);
      setError('');
    } catch (err) { setError(errorText(err)); }
    finally { setLoading(false); }
  }, [resource]);
  useEffect(() => { reload(); }, [reload]);

  async function view(id) {
    try {
      const { data } = await getRecord(resource, id);
      setDetail(data.record);
      setError('');
    } catch (err) { setError(errorText(err)); }
  }

  async function removeCategory(id) {
    if (!window.confirm(`Delete category #${id}? It cannot be deleted if used by a task or service.`)) return;
    try {
      const { data } = await deleteCategory(id);
      setNotice(data.message);
      setDetail(null);
      await reload();
    } catch (err) { setError(errorText(err)); }
  }

  const editLink = row => {
    if (resource === 'users' && row.role !== 'seller') return null;
    return `/forms/${info.edit}?${resource === 'users' ? 'providerId' : info.idField}=${row.id}`;
  };
  const deleteLink = row => `/forms/${info.remove}?${info.idField}=${row.id}`;

  return (
    <section className="card border-0 shadow-sm mb-4 p-3 p-md-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h2 className="h5 mb-0">{title} <span className="text-muted small">(GET)</span></h2>
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={reload}>Refresh</button>
      </div>
      {loading && <p>Loading records...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      {!loading && records.length === 0 && !error && <p className="text-secondary">No records yet. Create one using a form.</p>}
      {records.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>ID</th><th>Details</th><th>More</th></tr></thead>
            <tbody>{records.map(row => (
              <tr key={row.id}>
                <td className="fw-bold">#{row.id}</td>
                <td>
                  <strong>{row.title || row.name || row.email}</strong>
                  <div className="small text-secondary">
                    {resource === 'tasks' && `${row.category} · Rs ${row.budget} · ${row.status}`}
                    {resource === 'services' && `${row.category} · Rs ${row.price} · ${row.availability}`}
                    {resource === 'categories' && `${row.icon} ${row.description}`}
                    {resource === 'users' && `${row.role} · ${row.status}`}
                  </div>
                </td>
                <td>
                  <div className="d-flex flex-wrap gap-1">
                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => view(row.id)}>View</button>
                    {resource === 'categories' && role === 'admin' ? (
                      <>
                        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setEditingCategory(row)}>Edit</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeCategory(row.id)}>Delete</button>
                      </>
                    ) : (
                      <>
                        {info.edit && editLink(row) && <Link className="btn btn-sm btn-outline-primary" to={editLink(row)}>Edit</Link>}
                        {info.remove && row.role !== 'admin' && <Link className="btn btn-sm btn-outline-danger" to={deleteLink(row)}>Delete</Link>}
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {editingCategory && resource === 'categories' && (
        <EditCategory key={editingCategory.id} record={editingCategory} onCancel={() => setEditingCategory(null)} onSaved={async () => { setEditingCategory(null); setNotice('Category updated.'); await reload(); }} />
      )}
      {detail && (
        <div className="border rounded p-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h3 className="h6 mb-0">Record #{detail.id} (GET /api/{resource}/{detail.id})</h3>
            <button type="button" onClick={() => setDetail(null)} className="btn btn-sm btn-outline-secondary">Close</button>
          </div>
          <dl className="row mb-0">
            {Object.entries(detail).filter(([key]) => !['_id', 'createdAt', 'updatedAt'].includes(key)).map(([key,value]) => (
              <div className="col-sm-6 mb-2" key={key}>
                <dt className="small text-secondary text-capitalize">{key.replace(/([A-Z])/g,' $1')}</dt>
                <dd className="mb-0 text-break">{String(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}

export default function Records() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <main className="container py-4">
      <h1 className="h3 fw-bold">View and manage records</h1>
      <p className="text-secondary">GET loads saved MongoDB records. Use Edit to open a PUT form, or Delete to open a DELETE form.</p>
      <Link to="/forms" className="btn btn-warning mb-4">Back to forms</Link>
      {sections[user.role]?.map(info => <RecordsSection key={info.resource} info={info} role={user.role} />)}
      <p className="small text-muted">Demo accounts are hardcoded for login; admin user profiles in MongoDB are separate sample records.</p>
    </main>
  );
}
