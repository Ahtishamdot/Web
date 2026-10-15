import useApiItems from '../hooks/useApiItems.js'

export default function MyServicesTable() {
  const { items, loading, error } = useApiItems('/api/services')
  return (
    <div className="py-4"><div className="container"><div className="card border-0 shadow-sm p-4">
      <span className="form-badge">Service provider</span>
      <h2 className="h3 fw-bold mb-3">My services</h2>
      {error && <div className="alert alert-warning" role="status">{error}</div>}
      <div className="table-responsive"><table className="table table-hover align-middle mb-0">
        <thead><tr><th>Service ID</th><th>Service</th><th>Category</th><th>Price (Rs)</th><th>Availability</th></tr></thead>
        <tbody>{items.map(service => <tr key={service.id}>
          <td>{service.id}</td><td>{service.name}</td><td>{service.category}</td>
          <td>{service.price.toLocaleString('en-PK')}</td><td>{service.availability}</td>
        </tr>)}</tbody>
      </table></div>
      {!loading && !error && items.length === 0 && <p className="text-secondary mt-3 mb-0">No services yet.</p>}
      {loading && <p className="text-secondary mt-3 mb-0">Loading services...</p>}
    </div></div></div>
  )
}
