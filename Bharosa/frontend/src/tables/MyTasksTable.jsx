import useApiItems from '../hooks/useApiItems.js'

export default function MyTasksTable() {
  const { items, loading, error } = useApiItems('/api/tasks')
  return (
    <div className="py-4"><div className="container"><div className="card border-0 shadow-sm p-4">
      <span className="form-badge">Customer</span>
      <h2 className="h3 fw-bold mb-3">My tasks</h2>
      {error && <div className="alert alert-warning" role="status">{error}</div>}
      <div className="table-responsive"><table className="table table-hover align-middle mb-0">
        <thead><tr><th>Task ID</th><th>Task</th><th>Category</th><th>Budget (Rs)</th><th>Status</th></tr></thead>
        <tbody>{items.map(task => <tr key={task.id}>
          <td>{task.id}</td><td>{task.title}</td><td>{task.category}</td>
          <td>{task.budget.toLocaleString('en-PK')}</td><td>{task.status}</td>
        </tr>)}</tbody>
      </table></div>
      {!loading && !error && items.length === 0 && <p className="text-secondary mt-3 mb-0">No tasks yet.</p>}
      {loading && <p className="text-secondary mt-3 mb-0">Loading tasks...</p>}
    </div></div></div>
  )
}
