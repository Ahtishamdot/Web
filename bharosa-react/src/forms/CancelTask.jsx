function CancelTask() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Customer</span>
          <h2 className="h3 fw-bold mb-1">Cancel task</h2>
          <p className="text-secondary mb-4">Cancel a task you no longer need.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="cancelTaskId">Task ID</label>
              <input type="text" className="form-control" id="cancelTaskId" placeholder="e.g. 101" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="cancelTaskReason">Reason</label>
              <select className="form-select" id="cancelTaskReason" required>
                <option value="">Choose...</option>
                <option>Found someone else</option>
                <option>No longer needed</option>
                <option>Posted by mistake</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-check mb-4">
              <input className="form-check-input" type="checkbox" id="cancelTaskConfirm" required />
              <label className="form-check-label" htmlFor="cancelTaskConfirm">I confirm I want to cancel this task</label>
            </div>
            <button type="submit" className="btn btn-danger w-100">Cancel task</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CancelTask;
