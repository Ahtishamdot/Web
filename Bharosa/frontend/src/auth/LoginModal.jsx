import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import { ROLE_LABELS } from './roles.js'

const summaries = {
  customer: 'Post, update, and manage your tasks.',
  seller: 'Add, edit, and manage your services.',
  admin: 'Manage categories, providers, and users.',
}

export default function LoginModal() {
  const { loginOpen, closeLogin, login } = useAuth()
  const [selection, setSelection] = useState('customer')
  const firstChoiceRef = useRef(null)
  const modalRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!loginOpen) return
    const previousActive = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstChoiceRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLogin()
      if (event.key !== 'Tab' || !modalRef.current) return
      const focusables = [...modalRef.current.querySelectorAll('button:not([disabled]), input:not([disabled])')]
      if (!focusables.length) return
      if (event.shiftKey && document.activeElement === focusables[0]) {
        event.preventDefault()
        focusables.at(-1).focus()
      } else if (!event.shiftKey && document.activeElement === focusables.at(-1)) {
        event.preventDefault()
        focusables[0].focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousActive?.focus?.()
    }
  }, [loginOpen, closeLogin])

  if (!loginOpen) return null

  const submit = (event) => {
    event.preventDefault()
    if (login(selection)) navigate('/dashboard')
  }

  return (
    <div className="login-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) closeLogin()
    }}>
      <div className="login-dialog card shadow-lg border-0" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="login-heading" aria-describedby="login-description">
        <div className="p-4 p-sm-5">
          <div className="d-flex align-items-start justify-content-between gap-3 mb-2">
            <div>
              <span className="badge text-bg-warning mb-2">Bharosa</span>
              <h2 className="h3 fw-bold mb-1" id="login-heading">Log in to your workspace</h2>
            </div>
            <button type="button" className="btn-close mt-1" aria-label="Close login" onClick={closeLogin} />
          </div>
          <p className="text-secondary mb-4" id="login-description">Choose your role to see its related forms and tables.</p>
          <form onSubmit={submit}>
            <fieldset>
              <legend className="visually-hidden">Select your role</legend>
              <div className="d-grid gap-2">
                {Object.entries(ROLE_LABELS).map(([value, label], index) => (
                  <label className={`role-choice ${selection === value ? 'selected' : ''}`} key={value}>
                    <input
                      ref={index === 0 ? firstChoiceRef : undefined}
                      className="form-check-input m-0"
                      type="radio"
                      name="stakeholder-role"
                      value={value}
                      checked={selection === value}
                      onChange={() => setSelection(value)}
                    />
                    <span><strong>{label}</strong><small className="d-block text-secondary mt-1">{summaries[value]}</small></span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="btn btn-warning fw-bold w-100 mt-4 py-2" type="submit">Continue as {ROLE_LABELS[selection]}</button>
          </form>
          <p className="small text-secondary mt-3 mb-0">Demo role selection only — no password or secure account authentication is configured.</p>
        </div>
      </div>
    </div>
  )
}
