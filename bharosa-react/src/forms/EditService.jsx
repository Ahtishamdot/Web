function EditService() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Service provider</span>
          <h2 className="h3 fw-bold mb-1">Edit service</h2>
          <p className="text-secondary mb-4">Change the price or availability of a listed service.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="editSrvId">Service ID</label>
              <input type="text" className="form-control" id="editSrvId" placeholder="e.g. 201" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="editSrvPrice">New price (Rs)</label>
              <input type="number" className="form-control" id="editSrvPrice" placeholder="2500" min="1" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="editSrvAvail">Availability</label>
              <select className="form-select" id="editSrvAvail" required>
                <option value="">Choose...</option>
                <option>Weekdays</option>
                <option>Weekends</option>
                <option>Every day</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="editSrvDesc">Updated description</label>
              <textarea className="form-control" id="editSrvDesc" rows="3" placeholder="What changed?" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Save changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditService;
