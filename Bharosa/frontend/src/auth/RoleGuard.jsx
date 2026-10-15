import { Link } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import { ROLE_LABELS } from './roles.js'

export default function RoleGuard({ requiredRole, children }) {
  const { role, openLogin } = useAuth()
  if (role === requiredRole) return children

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-sm mx-auto p-4 p-md-5 text-center" style={{ maxWidth: 560 }}>
        <h1 className="h3 fw-bold">{!role ? 'Log in to continue' : 'This page belongs to another role'}</h1>
        <p className="text-secondary">{!role
          ? `Please choose ${ROLE_LABELS[requiredRole]} in the login popup to open this page.`
          : `You are signed in as ${ROLE_LABELS[role]}. Only the ${ROLE_LABELS[requiredRole]} workspace can access this page.`}</p>
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          <button className="btn btn-warning fw-bold" onClick={openLogin}>Choose a role</button>
          <Link className="btn btn-outline-dark" to={role ? '/dashboard' : '/'}>{role ? 'My workspace' : 'Home'}</Link>
        </div>
      </div>
    </div>
  )
}
