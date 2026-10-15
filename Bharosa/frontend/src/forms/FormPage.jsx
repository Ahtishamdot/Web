import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FORM_SCHEMAS, ZOD_SCHEMAS } from '../validation/schemas.js'
import { ROLE_LABELS } from '../auth/roles.js'

function initialValues(fields) {
  return Object.fromEntries(
    Object.entries(fields).map(([name, field]) => [name, field.type === 'boolean' ? false : '']),
  )
}

export default function FormPage({ action }) {
  const form = FORM_SCHEMAS[action]
  const [feedback, setFeedback] = useState(null)
  const {
    register, handleSubmit, reset, setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ZOD_SCHEMAS[action]),
    defaultValues: initialValues(form.fields),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    shouldFocusError: true,
  })

  const submit = async (data) => {
    // The resolver passes correctly typed, trimmed Zod output (numbers, not strings).
    setFeedback(null)
    try {
      const response = await fetch(`/api/actions/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const resultBody = await response.json()
      if (!response.ok) {
        for (const [name, message] of Object.entries(resultBody.errors || {})) {
          if (Object.hasOwn(form.fields, name)) {
            setError(name, { type: 'server', message }, { shouldFocus: true })
          }
        }
        setFeedback({ kind: 'danger', text: resultBody.message || 'Unable to submit the form.' })
        return
      }
      reset()
      setFeedback({ kind: 'success', text: resultBody.message || 'Demo request accepted.' })
    } catch {
      setFeedback({ kind: 'danger', text: 'Cannot reach the backend. Start it in a separate terminal with npm start.' })
    }
  }

  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">{ROLE_LABELS[form.role]}</span>
          <h1 className="h3 fw-bold mb-1">{form.title}</h1>
          <p className="text-secondary mb-4">{form.description}</p>
          {feedback && <div className={`alert alert-${feedback.kind}`} role="alert">{feedback.text}</div>}
          <form onSubmit={handleSubmit(submit, () => setFeedback(null))} noValidate>
            {Object.entries(form.fields).map(([name, field]) => {
              const id = `${action}-${name}`
              const error = errors[name]?.message
              const controlProps = {
                id,
                'aria-invalid': !!error,
                'aria-describedby': error ? `${id}-error` : undefined,
                ...register(name),
              }
              if (field.type === 'boolean') return (
                <div className="form-check mb-3" key={name}>
                  <input type="checkbox" className={`form-check-input ${error ? 'is-invalid' : ''}`} {...controlProps} />
                  <label htmlFor={id} className="form-check-label">{field.label}</label>
                  {error && <div className="input-error" id={`${id}-error`} role="alert">{error}</div>}
                </div>
              )
              return (
                <div className="mb-3" key={name}>
                  <label className="form-label" htmlFor={id}>{field.label}</label>
                  {field.type === 'enum' ? (
                    <select className={`form-select ${error ? 'is-invalid' : ''}`} {...controlProps}>
                      <option value="">Choose...</option>
                      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : field.control === 'textarea' ? (
                    <textarea className={`form-control ${error ? 'is-invalid' : ''}`} rows={3} placeholder={field.placeholder} {...controlProps} />
                  ) : (
                    <input
                      type={field.type === 'integer' ? 'number' : 'text'}
                      inputMode={field.type === 'integer' ? 'numeric' : undefined}
                      min={field.type === 'integer' ? field.min : undefined}
                      max={field.type === 'integer' ? field.max : undefined}
                      step={field.type === 'integer' ? '1' : undefined}
                      placeholder={field.placeholder}
                      className={`form-control ${error ? 'is-invalid' : ''}`}
                      {...controlProps}
                    />
                  )}
                  {error && <div className="input-error" id={`${id}-error`} role="alert">{error}</div>}
                </div>
              )
            })}
            <button type="submit" disabled={isSubmitting} className={`btn ${form.destructive ? 'btn-danger' : 'btn-warning fw-bold'} w-100`}>
              {isSubmitting ? 'Submitting...' : form.button}
            </button>
          </form>
          <Link to="/dashboard" className="small mt-3 text-secondary">← Back to my workspace</Link>
        </div>
      </div>
    </div>
  )
}
