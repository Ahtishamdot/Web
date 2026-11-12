import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

// Wraps a group of routes. Not logged in -> that role's login page.
// Logged in as a different role -> back to their own forms list.
export default function RequireRole({ role }) {
  const { user } = useAuth()

  if (!user) return <Navigate to={`/login/${role}`} replace />
  if (user.role !== role) return <Navigate to="/forms" replace />
  return <Outlet />
}
