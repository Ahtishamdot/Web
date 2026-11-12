import { Link, Navigate } from 'react-router-dom'
import { FORMS } from '../schemas.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Shows only the forms that belong to the logged-in role.
export default function Forms() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-sm form-card mx-auto p-4">
        <h1 className="h3 fw-bold text-capitalize mb-1">{user.role} forms</h1>
        <p className="text-secondary mb-3">Logged in as {user.email}</p>
        <Link to="/records" className="btn btn-outline-primary mb-3">View saved records (GET)</Link>
        <div className="list-group list-group-flush">
          {Object.entries(FORMS)
            .filter(([, form]) => form.role === user.role)
            .map(([action, form]) => (
              <Link key={action} to={`/forms/${action}`} className="list-group-item list-group-item-action">
                {form.title}
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
