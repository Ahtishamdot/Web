import { createContext, useContext, useState } from 'react';
import { logoutUser } from '../api.js';
const AuthContext = createContext(null);
function readSavedUser() {
  if (!sessionStorage.getItem('authToken')) return null;
  try { return JSON.parse(sessionStorage.getItem('user')); } catch { return null; }
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSavedUser);
  function login(newUser, token) {
    sessionStorage.setItem('user', JSON.stringify(newUser));
    sessionStorage.setItem('authToken', token);
    setUser(newUser);
  }
  function logout() {
    logoutUser().catch(() => {});
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('user');
    setUser(null);
  }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
