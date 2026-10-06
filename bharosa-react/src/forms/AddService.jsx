function AddService() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Service provider</span>
          <h2 className="h3 fw-bold mb-1">Add service</h2>
          <p className="text-secondary mb-4">List a new service on your profile.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="addSrvName">Service name</label>
              <input type="text" className="form-control" id="addSrvName" placeholder="Electrical wiring repair" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addSrvCategory">Category</label>
              <select className="form-select" id="addSrvCategory" required>
                <option value="">Choose...</option>
                <option>Maids &amp; cleaners</option>
                <option>Electricians</option>
                <option>Plumbers</option>
                <option>Tutors</option>
                <option>Cooks</option>
                <option>Drivers</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addSrvPrice">Price (Rs)</label>
              <input type="number" className="form-control" id="addSrvPrice" placeholder="2000" min="1" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addSrvAvail">Availability</label>
              <select className="form-select" id="addSrvAvail" required>
                <option value="">Choose...</option>
                <option>Weekdays</option>
                <option>Weekends</option>
                <option>Every day</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addSrvDesc">Description</label>
              <textarea className="form-control" id="addSrvDesc" rows="3" placeholder="Short description of the service" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Add service</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddService;
