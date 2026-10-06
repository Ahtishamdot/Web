function PostTask() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">Customer</span>
          <h2 className="h3 fw-bold mb-1">Post a task</h2>
          <p className="text-secondary mb-4">Tell us what you need done.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="postTitle">Task title</label>
              <input type="text" className="form-control" id="postTitle" placeholder="Fix kitchen tap" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="postCategory">Category</label>
              <select className="form-select" id="postCategory" required>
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
              <label className="form-label" htmlFor="postCity">City</label>
              <select className="form-select" id="postCity" required>
                <option value="">Choose...</option>
                <option>Abbottabad</option>
                <option>Islamabad</option>
                <option>Rawalpindi</option>
                <option>Lahore</option>
                <option>Karachi</option>
                <option>Peshawar</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="postBudget">Budget (Rs)</label>
              <input type="number" className="form-control" id="postBudget" placeholder="1500" min="1" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="postDetails">Details</label>
              <textarea className="form-control" id="postDetails" rows="3" placeholder="Describe the job" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Post task</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PostTask;
