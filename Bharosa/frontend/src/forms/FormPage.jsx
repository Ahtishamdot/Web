import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FORM_SCHEMAS, validateForm } from '../validation/schemas.js'
import { ROLE_LABELS } from '../auth/roles.js'

function initialValues(fields) {
  return Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, field.type === 'boolean' ? false : '']))
}

export default function FormPage({ action }) {
  const schema = FORM_SCHEMAS[action]
  const [values, setValues] = useState(() => initialValues(schema.fields))
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const change = (name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    setFeedback(null)
  }

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return
    setFeedback(null)
    const result = validateForm(action, values)
    setErrors(result.errors)
    if (!result.valid) return
    setBusy(true)
    try {
      const response = await fetch(`/api/actions/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      })
      const resultBody = await response.json()
      if (!response.ok) {
        setErrors(resultBody.errors || {})
        setFeedback({ kind: 'danger', text: resultBody.message || 'Unable to submit the form.' })
        return
      }
      setFeedback({ kind: 'success', text: resultBody.message || 'Demo request accepted.' })
      setValues(initialValues(schema.fields))
    } catch {
      setFeedback({ kind: 'danger', text: 'Cannot reach the backend. Start it in a separate terminal with npm start.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">{ROLE_LABELS[schema.role]}</span>
          <h1 className="h3 fw-bold mb-1">{schema.title}</h1>
          <p className="text-secondary mb-4">{schema.description}</p>
          {feedback && <div className={`alert alert-${feedback.kind}`} role="alert">{feedback.text}</div>}
          <form onSubmit={submit} noValidate>
            {Object.entries(schema.fields).map(([name, field]) => {
              const id = `${action}-${name}`
              const error = errors[name]
              if (field.type === 'boolean') return (
                <div className="form-check mb-3" key={name}>
                  <input type="checkbox" id={id} className={`form-check-input ${error ? 'is-invalid' : ''}`} checked={values[name]} onChange={(event) => change(name, event.target.checked)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
                  <label htmlFor={id} className="form-check-label">{field.label}</label>
                  {error && <div className="input-error" id={`${id}-error`} role="alert">{error}</div>}
                </div>
              )
              return (
                <div className="mb-3" key={name}>
                  <label className="form-label" htmlFor={id}>{field.label}</label>
                  {field.type === 'enum' ? (
                    <select id={id} className={`form-select ${error ? 'is-invalid' : ''}`} value={values[name]} onChange={(event) => change(name, event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} required>
                      <option value="">Choose...</option>
                      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : field.control === 'textarea' ? (
                    <textarea id={id} className={`form-control ${error ? 'is-invalid' : ''}`} rows={3} placeholder={field.placeholder} value={values[name]} onChange={(event) => change(name, event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} required />
                  ) : (
                    <input id={id} type={field.type === 'integer' ? 'number' : 'text'} inputMode={field.type === 'integer' ? 'numeric' : undefined} min={field.type === 'integer' ? field.min : undefined} max={field.type === 'integer' ? field.max : undefined} step={field.type === 'integer' ? '1' : undefined} className={`form-control ${error ? 'is-invalid' : ''}`} placeholder={field.placeholder} value={values[name]} onChange={(event) => change(name, event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} required />
                  )}
                  {error && <div className="input-error" id={`${id}-error`} role="alert">{error}</div>}
                </div>
              )
            })}
            <button type="submit" disabled={busy} className={`btn ${schema.destructive ? 'btn-danger' : 'btn-warning fw-bold'} w-100`}>{busy ? 'Submitting...' : schema.button}</button>
          </form>
          <Link to="/dashboard" className="small mt-3 text-secondary">← Back to my workspace</Link>
        </div>
      </div>
    </div>
  )
}
