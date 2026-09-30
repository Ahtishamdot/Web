import { categories } from '../data.js'

export default function Categories() {
  return (
    <section className="py-5 bg-light" id="categories">
      <div className="container">
        <h2 className="mb-4 fw-bold">Categories</h2>
        <div className="row row-cols-2 row-cols-md-4 g-4">
          {categories.map((cat) => (
            <div key={cat.name} className="col">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={cat.src}
                  className="card-img-top"
                  alt={cat.name}
                  style={{ objectFit: 'cover', height: 150 }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold m-0 fs-6">{cat.name}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
