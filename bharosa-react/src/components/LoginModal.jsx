import { useEffect, useState } from 'react'

const ROLES = [
  {
    id: 'households',
    icon: '🏠',
    label: 'Household',
    blurb: 'Post tasks, check workers and leave reviews.',
    idLabel: 'Phone or email',
    idType: 'text',
    idPlaceholder: '0300-1234567 or you@example.com',
  },
  {
    id: 'providers',
    icon: '🛠️',
    label: 'Service provider',
    blurb: 'Manage your profile, jobs and availability.',
    idLabel: 'Registered phone',
    idType: 'tel',
    idPlaceholder: '0300-1234567',
  },
  {
    id: 'admin',
    icon: '🛡️',
    label: 'Admin',
    blurb: 'Verify providers and handle reports.',
    idLabel: 'Admin ID or email',
    idType: 'text',
    idPlaceholder: 'admin@bharosa.pk',
  },
]

export default function LoginModal({ open, onClose }) {
  const [roleId, setRoleId] = useState(null)
  const [signedIn, setSignedIn] = useState(false)

  const role = ROLES.find((r) => r.id === roleId)

  // Reset to the role menu each time the modal is reopened
  useEffect(() => {
    if (open) {
      setRoleId(null)
      setSignedIn(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    document.body.classList.add('modal-open')
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    // TODO: call your auth API here with { role: roleId, identifier, password }
    console.log('Login attempt:', { role: roleId, identifier: fd.get('identifier') })
    setSignedIn(true)
  }

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="loginModalLabel"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <div className="modal-header border-0 pb-0">
              {role && !signedIn && (
                <button type="button" className="btn btn-sm btn-link text-secondary text-decoration-none" onClick={() => setRoleId(null)}>
                  ← Back
                </button>
              )}
              <button type="button" className="btn-close ms-auto" aria-label="Close" onClick={onClose} />
            </div>

            <div className="modal-body pt-0">
              {/* Step 1: choose a role */}
              {!role && (
                <>
                  <h2 className="fw-bold text-center mb-1" id="loginModalLabel">Log in to Bharosa</h2>
                  <p className="text-secondary text-center mb-4">How would you like to log in?</p>
                  <div className="d-grid gap-3">
                    {ROLES.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        className="btn btn-outline-dark text-start d-flex align-items-center gap-3 p-3"
                        onClick={() => setRoleId(r.id)}
                      >
                        <span className="fs-2">{r.icon}</span>
                        <span>
                          <span className="d-block fw-bold">Log in as {r.label}</span>
                          <span className="d-block small text-secondary">{r.blurb}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* Step 2: credentials */}
              {role && !signedIn && (
                <form onSubmit={handleSubmit}>
                  <div className="text-center mb-4">
                    <div className="fs-1">{role.icon}</div>
                    <h2 className="h4 fw-bold mb-0" id="loginModalLabel">{role.label} login</h2>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="login-id" className="form-label fw-semibold">{role.idLabel}</label>
                    <input
                      id="login-id"
                      name="identifier"
                      type={role.idType}
                      className="form-control"
                      placeholder={role.idPlaceholder}
                      required
                      autoFocus
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="login-pw" className="form-label fw-semibold">Password</label>
                    <input id="login-pw" name="password" type="password" className="form-control" required />
                  </div>

                  <button type="submit" className="btn btn-warning w-100">Log in</button>

                  <div className="d-flex justify-content-between small mt-3">
                    <a href="#" className="text-secondary" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                    {role.id !== 'admin' && (
                      <a href="#get-started" className="text-secondary" onClick={onClose}>New here? Get started</a>
                    )}
                  </div>
                </form>
              )}

              {/* Step 3: placeholder confirmation until real auth is connected */}
              {role && signedIn && (
                <div className="text-center py-3">
                  <div className="alert alert-success">
                    Signed in as {role.label} (demo). Connect your auth backend in <code>LoginModal.jsx</code>.
                  </div>
                  <button className="btn btn-dark" onClick={onClose}>Close</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  )
}
