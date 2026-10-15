import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-4 fw-bold mb-4">Know who's walking into your home.</h1>
            <p className="fs-5 text-secondary mb-4">
              Bharosa verifies maids, electricians, plumbers, cooks, and tutors across Pakistan.
              Post a task or search the directory, and get matched with someone who's already done
              that exact kind of work.
            </p>

            <div className="d-flex gap-3 mb-3">
              <Link to="/forms/post-task" className="btn btn-warning px-4 py-2">Find verified help</Link>
              <Link to="/forms/add-service" className="btn btn-outline-dark px-4 py-2">List your services</Link>
            </div>
            <p className="small text-secondary">CNIC-checked profiles · Reviews from real households</p>
          </div>

          <div className="col-lg-5 mt-4 mt-lg-0">
            <div className="card shadow-sm border-0 p-4">
              <div className="fw-bold fs-5 mb-2">Verified Worker Profile</div>
              <div className="text-warning fs-4 mb-2">★★★★★</div>
              <p className="text-secondary m-0">✓ CNIC verified</p>
              <p className="text-secondary m-0">✓ 47 completed jobs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
