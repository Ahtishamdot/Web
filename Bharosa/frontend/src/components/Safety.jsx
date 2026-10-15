import { safetyPoints } from '../data.js'

export default function Safety() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-4">Safety is our foundation.</h2>
            <p className="fs-5 text-secondary mb-3">
              We do not allow anonymous profiles on Bharosa. Every service provider goes through a
              screening process before they can access the platform.
            </p>
            <ul className="list-unstyled text-secondary fs-5 mt-4">
              {safetyPoints.map((p) => (
                <li key={p.title} className="mb-3">
                  <strong className="text-dark">✓ {p.title}</strong> {p.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=600&q=80"
              alt="Trust and Safety"
              className="img-fluid rounded shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
