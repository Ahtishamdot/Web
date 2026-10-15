import { problems } from '../data.js'

export default function Problem() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container">
        <h2 className="mb-4 fw-bold">Right now, hiring help is a gamble.</h2>
        <div className="row">
          <div className="col-12">
            {problems.map((text, i) => (
              <p
                key={i}
                className={`fs-5 py-3 ${i < problems.length - 1 ? 'border-bottom' : ''}`}
              >
                <span className="text-warning fw-bold me-3">{String(i + 1).padStart(2, '0')}</span>
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
