function UpdateTask() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Customer</span>
          <h2 className="h3 fw-bold mb-1">Update task</h2>
          <p className="text-secondary mb-4">Change the details of a task you already posted.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="updTaskId">Task ID</label>
              <input type="text" className="form-control" id="updTaskId" placeholder="e.g. 101" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="updTaskBudget">New budget (Rs)</label>
              <input type="number" className="form-control" id="updTaskBudget" placeholder="2000" min="1" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="updTaskStatus">Status</label>
              <select className="form-select" id="updTaskStatus" required>
                <option value="">Choose...</option>
                <option>Open</option>
                <option>Assigned</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="updTaskDetails">Updated details</label>
              <textarea className="form-control" id="updTaskDetails" rows="3" placeholder="What changed?" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Save changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateTask;
