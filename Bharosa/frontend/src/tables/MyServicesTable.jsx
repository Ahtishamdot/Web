function MyServicesTable() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm p-4">
          <span className="form-badge">Service provider</span>
          <h2 className="h3 fw-bold mb-3">My services</h2>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Service ID</th>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Price (Rs)</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>201</td>
                  <td>Electrical wiring repair</td>
                  <td>Electricians</td>
                  <td>2,000</td>
                  <td>Weekdays</td>
                </tr>
                <tr>
                  <td>202</td>
                  <td>Fan installation</td>
                  <td>Electricians</td>
                  <td>800</td>
                  <td>Every day</td>
                </tr>
                <tr>
                  <td>203</td>
                  <td>Full house rewiring</td>
                  <td>Electricians</td>
                  <td>25,000</td>
                  <td>Weekends</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyServicesTable;
