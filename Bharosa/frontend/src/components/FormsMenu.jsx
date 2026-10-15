import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import { ROLE_LABELS, ROLE_PAGES } from '../auth/roles.js'

export default function FormsMenu() {
  const { role, openLogin, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => setOpen(false), [pathname, role])
  useEffect(() => {
    if (!open) return
    const onOutside = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false)
    }
    const onEscape = (event) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEscape)
    }
  }, [open])

  if (!role) return <button type="button" className="btn btn-dark px-4" onClick={openLogin}>Login</button>

  const signOut = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <div className="position-relative" ref={wrapRef}>
      <button type="button" className={`btn ${open || pathname === '/dashboard' || pathname.startsWith('/forms/') || pathname.startsWith('/tables/') ? 'btn-warning fw-bold' : 'btn-dark'}`} aria-expanded={open} aria-haspopup="true" aria-controls="stakeholder-menu" onClick={() => setOpen((value) => !value)}>
        {ROLE_LABELS[role]} <span aria-hidden="true">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <nav className="stakeholder-menu position-absolute end-0 mt-2 bg-white border rounded shadow p-3" id="stakeholder-menu" aria-label={`${ROLE_LABELS[role]} actions`}>
          <p className="text-secondary small fw-bold mb-2">{ROLE_LABELS[role]} workspace</p>
          <div className="d-grid gap-1">
            <NavLink to="/dashboard" className={({ isActive }) => `btn btn-sm text-start ${isActive ? 'btn-warning' : 'btn-light'}`}>Dashboard</NavLink>
            {ROLE_PAGES[role].map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `btn btn-sm text-start ${isActive ? 'btn-warning' : 'btn-light'}`}>{label}</NavLink>
            ))}
            <hr className="my-2" />
            <button type="button" className="btn btn-sm btn-outline-danger text-start" onClick={signOut}>Logout / switch role</button>
          </div>
        </nav>
      )}
    </div>
  )
}
