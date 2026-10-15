import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-5">
      <div className="container text-center py-5">
        <h1 className="display-5 fw-bold mb-3">Page not found</h1>
        <p className="text-secondary mb-4">That page doesn't exist. Use the Forms menu or head back home.</p>
        <Link to="/" className="btn btn-warning px-4">Back to home</Link>
      </div>
    </div>
  )
}
