import { Link } from 'react-router-dom'

export default function BottomCTA() {
  return (
    <section className="py-5 bg-warning text-dark text-center">
      <div className="container py-4">
        <h2 className="fw-bold mb-3">Ready to find trusted help?</h2>
        <p className="fs-5 mb-4">Post a task, list a service, or manage the platform.</p>
        <Link to="/forms/post-task" className="btn btn-dark btn-lg px-5">Get started</Link>
      </div>
    </section>
  )
}
