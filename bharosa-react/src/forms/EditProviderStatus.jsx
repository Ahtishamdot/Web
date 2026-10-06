function EditProviderStatus() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Admin</span>
          <h2 className="h3 fw-bold mb-1">Edit provider status</h2>
          <p className="text-secondary mb-4">Verify, suspend or mark a provider as pending.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="editProvId">Provider ID</label>
              <input type="text" className="form-control" id="editProvId" placeholder="e.g. 2" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="editProvStatus">New status</label>
              <select className="form-select" id="editProvStatus" required>
                <option value="">Choose...</option>
                <option>Verified</option>
                <option>Pending</option>
                <option>Suspended</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="editProvNotes">Notes</label>
              <textarea className="form-control" id="editProvNotes" rows="3" placeholder="Reason for the change" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Update status</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditProviderStatus;
