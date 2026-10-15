import { steps } from '../data.js'

export default function HowItWorks() {
  return (
    <section className="bg-dark py-5 text-white" id="how">
      <div className="container">
        <h2 className="mb-4 fw-bold">How Bharosa works</h2>
        <div className="row g-4">
          {steps.map((step, i) => (
            <div key={i} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 shadow-sm border-0 text-dark">
                <img
                  src={step.src}
                  className="card-img-top"
                  alt={step.alt}
                  style={{ objectFit: 'cover', height: 150 }}
                />
                <div className="card-body">
                  <h3 className="text-warning fw-bold mb-2">{i + 1}</h3>
                  <p className="card-text m-0">{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
