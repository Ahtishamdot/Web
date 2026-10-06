function AddCategory() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="">
          <span className="form-badge">Admin</span>
          <h2 className="h3 fw-bold mb-1">Add category</h2>
          <p className="text-secondary mb-4">Add a new service category to the directory.</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label" htmlFor="addCatName">Category name</label>
              <input type="text" className="form-control" id="addCatName" placeholder="Painters" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addCatIcon">Icon (emoji)</label>
              <input type="text" className="form-control" id="addCatIcon" placeholder="🎨" required />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="addCatDesc">Description</label>
              <textarea className="form-control" id="addCatDesc" rows="3" placeholder="Short description of the category" required></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Add category</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCategory;
