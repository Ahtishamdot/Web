function UsersTable() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm p-4">
          <span className="form-badge">Admin</span>
          <h2 className="h3 fw-bold mb-3">All users</h2>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>City</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Ayesha Khan</td>
                  <td>Customer</td>
                  <td>Islamabad</td>
                  <td>Active</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Imran Ali</td>
                  <td>Service provider</td>
                  <td>Abbottabad</td>
                  <td>Verified</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Bilal Ahmed</td>
                  <td>Service provider</td>
                  <td>Rawalpindi</td>
                  <td>Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UsersTable;
