function RemoveUser() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Admin</span>
          <h2 className="h3 fw-bold mb-1">Remove user</h2>
          <p className="text-secondary mb-4">Permanently remove a user account from the platform.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="rmUserId">User ID</label>
              <input type="text" className="form-control" id="rmUserId" placeholder="e.g. 3" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="rmUserReason">Reason</label>
              <select className="form-select" id="rmUserReason" required>
                <option value="">Choose...</option>
                <option>Fake profile</option>
                <option>Abuse or complaint</option>
                <option>User request</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-check mb-4">
              <input className="form-check-input" type="checkbox" id="rmUserConfirm" required />
              <label className="form-check-label" htmlFor="rmUserConfirm">I confirm I want to remove this user</label>
            </div>
            <button type="submit" className="btn btn-danger w-100">Remove user</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RemoveUser;
