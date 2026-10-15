import useApiItems from '../hooks/useApiItems.js'

export default function UsersTable() {
  const { items, loading, error } = useApiItems('/api/users')
  return (
    <div className="py-4"><div className="container"><div className="card border-0 shadow-sm p-4">
      <span className="form-badge">Admin</span>
      <h2 className="h3 fw-bold mb-3">All users</h2>
      {error && <div className="alert alert-warning" role="status">{error}</div>}
      <div className="table-responsive"><table className="table table-hover align-middle mb-0">
        <thead><tr><th>User ID</th><th>Name</th><th>Role</th><th>City</th><th>Status</th></tr></thead>
        <tbody>{items.map(user => <tr key={user.id}>
          <td>{user.id}</td><td>{user.name}</td><td>{user.role}</td>
          <td>{user.city}</td><td>{user.status}</td>
        </tr>)}</tbody>
      </table></div>
      {!loading && !error && items.length === 0 && <p className="text-secondary mt-3 mb-0">No users yet.</p>}
      {loading && <p className="text-secondary mt-3 mb-0">Loading users...</p>}
    </div></div></div>
  )
}
