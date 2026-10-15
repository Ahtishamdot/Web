import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ROLE_LABELS } from './roles.js'

const AuthContext = createContext(null)
const STORAGE_KEY = 'bharosa-demo-role'

function initialRole() {
  try {
    const role = window.sessionStorage.getItem(STORAGE_KEY)
    return Object.hasOwn(ROLE_LABELS, role) ? role : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [role, setRole] = useState(initialRole)
  const [loginOpen, setLoginOpen] = useState(false)

  useEffect(() => {
    try {
      if (role) window.sessionStorage.setItem(STORAGE_KEY, role)
      else window.sessionStorage.removeItem(STORAGE_KEY)
    } catch { /* Private browsing can disable session storage. */ }
  }, [role])

  const value = useMemo(() => ({
    role,
    loginOpen,
    openLogin: () => setLoginOpen(true),
    closeLogin: () => setLoginOpen(false),
    login: (newRole) => {
      if (!Object.hasOwn(ROLE_LABELS, newRole)) return false
      setRole(newRole)
      setLoginOpen(false)
      return true
    },
    logout: () => setRole(null),
  }), [role, loginOpen])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used under AuthProvider')
  return auth
}
