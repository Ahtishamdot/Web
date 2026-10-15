function MyTasksTable() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm p-4">
          <span className="form-badge">Customer</span>
          <h2 className="h3 fw-bold mb-3">My tasks</h2>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Task ID</th>
                  <th>Task</th>
                  <th>Category</th>
                  <th>Budget (Rs)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>101</td>
                  <td>Fix kitchen tap</td>
                  <td>Plumbers</td>
                  <td>1,500</td>
                  <td>Open</td>
                </tr>
                <tr>
                  <td>102</td>
                  <td>Deep clean 3-bed house</td>
                  <td>Maids &amp; cleaners</td>
                  <td>4,000</td>
                  <td>Assigned</td>
                </tr>
                <tr>
                  <td>103</td>
                  <td>Math tutor for O-levels</td>
                  <td>Tutors</td>
                  <td>8,000</td>
                  <td>Completed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyTasksTable;
