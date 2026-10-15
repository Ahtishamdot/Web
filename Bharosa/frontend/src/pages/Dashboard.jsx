import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import { ROLE_LABELS, ROLE_PAGES } from '../auth/roles.js'

export default function Dashboard() {
  const { role, openLogin } = useAuth()
  if (!role) return (
    <div className="container py-5 text-center">
      <h1 className="h2 fw-bold">Choose your workspace</h1>
      <p className="text-secondary">Log in as an admin, customer, or seller to see your available forms.</p>
      <button className="btn btn-warning fw-bold" onClick={openLogin}>Log in</button>
    </div>
  )

  return (
    <div className="container py-5">
      <span className="form-badge">{ROLE_LABELS[role]} workspace</span>
      <h1 className="h2 fw-bold mb-2">Welcome, {ROLE_LABELS[role]}</h1>
      <p className="text-secondary mb-4">Your forms and records are listed below.</p>
      <div className="row g-3">
        {ROLE_PAGES[role].map(({ to, label, type }) => (
          <div className="col-12 col-sm-6 col-lg-3" key={to}>
            <Link to={to} className="dashboard-tile card h-100 p-4 shadow-sm border-0 text-decoration-none text-dark">
              <span className="badge text-bg-light align-self-start mb-3">{type === 'form' ? 'Form' : 'Table'}</span>
              <h2 className="h5 fw-bold mb-2">{label}</h2>
              <span className="small text-secondary">Open {type} →</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
