import { householdPoints, providerPoints } from '../data.js'

export default function BothSides() {
  return (
    <section className="py-5 bg-light border-top">
      <div className="container">
        <h2 className="mb-4 fw-bold text-center">Built for both sides</h2>
        <div className="row g-4 mt-2">
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm p-4 p-lg-5">
              <h3 className="mb-4 fw-bold">For Households</h3>
              <ul className="text-secondary mb-4 fs-5" style={{ lineHeight: 1.8 }}>
                {householdPoints.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm p-4 p-lg-5 bg-dark text-white">
              <h3 className="mb-4 fw-bold text-warning">For Providers</h3>
              <ul className="text-white-50 mb-4 fs-5" style={{ lineHeight: 1.8 }}>
                {providerPoints.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
