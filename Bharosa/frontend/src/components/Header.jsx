import { Link, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-white border-bottom py-3 sticky-top">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="text-dark text-decoration-none" aria-label="Bharosa home">
          <Logo />
        </Link>

        <nav className="d-none d-md-flex gap-4">
          <Link to="/#how" className="text-secondary text-decoration-none">How it works</Link>
          <Link to="/#categories" className="text-secondary text-decoration-none">Categories</Link>
          <Link to="/#faq" className="text-secondary text-decoration-none">FAQ</Link>
        </nav>

        {user ? (
          <div className="d-flex align-items-center gap-2">
            <span className="text-secondary small text-capitalize d-none d-sm-inline">{user.role}</span>
            <Link to="/forms" className="btn btn-dark px-3">Forms</Link>
            <Link to="/records" className="btn btn-outline-dark px-3">View records</Link>
            <button type="button" className="btn btn-outline-secondary" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-dark px-4">Login</Link>
        )}
      </div>
    </header>
  )
}
