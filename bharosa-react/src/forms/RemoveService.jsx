function RemoveService() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Service provider</span>
          <h2 className="h3 fw-bold mb-1">Remove service</h2>
          <p className="text-secondary mb-4">Remove a service from your profile.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="rmSrvId">Service ID</label>
              <input type="text" className="form-control" id="rmSrvId" placeholder="e.g. 201" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="rmSrvReason">Reason</label>
              <select className="form-select" id="rmSrvReason" required>
                <option value="">Choose...</option>
                <option>No longer offered</option>
                <option>Wrong listing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-check mb-4">
              <input className="form-check-input" type="checkbox" id="rmSrvConfirm" required />
              <label className="form-check-label" htmlFor="rmSrvConfirm">I confirm I want to remove this service</label>
            </div>
            <button type="submit" className="btn btn-danger w-100">Remove service</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RemoveService;
