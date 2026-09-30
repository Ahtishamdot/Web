import { testimonials } from '../data.js'

export default function Testimonials() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container">
        <h2 className="mb-5 fw-bold text-center">What early users are saying</h2>
        <div className="row g-4">
          {testimonials.map((t) => (
            <div key={t.author} className="col-md-4">
              <div className="card h-100 border border-light bg-light p-4 shadow-sm">
                <div className="text-warning mb-2 fs-5">★★★★★</div>
                <p className="fst-italic text-secondary">{t.quote}</p>
                <h6 className="fw-bold m-0 mt-auto">{t.author}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
