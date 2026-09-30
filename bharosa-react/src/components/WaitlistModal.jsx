import { useEffect, useState } from 'react'

export default function WaitlistModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('need')
  const [submitted, setSubmitted] = useState(false)

  // Lock body scroll + close on Escape while the modal is open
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
    // TODO: send { email, role } to your backend / form service here
    setSubmitted(true)
  }

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlistModalLabel"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <div className="modal-header border-0 pb-0">
              <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
            </div>

            <div className="modal-body text-center pt-0">
              <h2 className="fw-bold mb-3" id="waitlistModalLabel">
                Be first in when Bharosa launches.
              </h2>
              <p className="text-secondary mb-4">
                Starting in Abbottabad and Islamabad, expanding from there.
              </p>

              <div className="mx-auto" style={{ maxWidth: 400 }}>
                {!submitted ? (
                  <>
                    <form className="d-flex gap-2 mb-3" onSubmit={handleSubmit}>
                      <input
                        type="email"
                        className="form-control"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <button type="submit" className="btn btn-warning">Join</button>
                    </form>

                    <div className="d-flex justify-content-center gap-3">
                      <label>
                        <input
                          type="radio"
                          name="role"
                          checked={role === 'need'}
                          onChange={() => setRole('need')}
                        />{' '}
                        I need help
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="role"
                          checked={role === 'provide'}
                          onChange={() => setRole('provide')}
                        />{' '}
                        I provide a service
                      </label>
                    </div>
                  </>
                ) : (
                  <div className="alert alert-success mt-4">
                    You're on the list. We'll email you when we launch!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  )
}
