import { useEffect, useMemo, useState } from 'react'
import { formSchemas, initialCategories, validateForm } from '@contracts/schemas.js'
import { formConfigs } from './formConfigs.js'

const changedEvent = 'bharosa:data-updated'

function emptyFields(fields) {
  return Object.fromEntries(fields.map(field => [field.name, field.type === 'checkbox' ? false : '']))
}

export default function ValidatedForm({ formName }) {
  const config = formConfigs[formName]
  const schema = formSchemas[formName]
  const initial = useMemo(() => emptyFields(config.fields), [config])
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(false)
  const [categories, setCategories] = useState(initialCategories)

  useEffect(() => {
    let mounted = true
    async function refreshCategories() {
      try {
        const response = await fetch('/api/categories')
        if (!response.ok) return
        const data = await response.json()
        if (mounted && Array.isArray(data.items)) setCategories(data.items.map(item => item.name))
      } catch {
        // The API warning appears if a form is submitted without the backend running.
      }
    }
    refreshCategories()
    window.addEventListener(changedEvent, refreshCategories)
    return () => { mounted = false; window.removeEventListener(changedEvent, refreshCategories) }
  }, [])

  function onChange(name, newValue) {
    setValues(current => ({ ...current, [name]: newValue }))
    setErrors(current => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    setNotice(null)
  }

  async function onSubmit(event) {
    event.preventDefault()
    setNotice(null)
    const payload = Object.fromEntries(config.fields.map(field => {
      const raw = values[field.name]
      // Convert numeric INPUT STRINGS to actual JSON numbers. Empty/invalid input is null,
      // not Number('') === 0. Neither client nor server allows numeric strings.
      const value = field.type === 'number'
        ? (String(raw).trim() !== '' && Number.isFinite(Number(raw)) ? Number(raw) : null)
        : raw
      return [field.name, value]
    }))
    const result = validateForm(formName, payload)
    if (!result.success) {
      setErrors(result.errors)
      const firstField = config.fields.find(field => result.errors[field.name])
      if (firstField) document.getElementById(`${formName}-${firstField.name}`)?.focus()
      return
    }
    setErrors({})
    setBusy(true)
    try {
      const response = await fetch(config.endpoint, {
        method: config.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      })
      const body = await response.json()
      if (!response.ok) {
        if (body.errors) setErrors(body.errors)
        setNotice({ type: 'danger', text: body.message || 'The request was rejected.' })
        return
      }
      setNotice({ type: 'success', text: body.message || 'Saved successfully.' })
      setValues(emptyFields(config.fields))
      window.dispatchEvent(new Event(changedEvent))
    } catch {
      setNotice({ type: 'danger', text: 'Cannot reach the API. Start the backend on port 4000 and try again.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="py-4">
      <div className="container">
        <div className="card border-0 shadow-sm form-card mx-auto p-4">
          <span className="form-badge">{config.role}</span>
          <h2 className="h3 fw-bold mb-1">{config.title}</h2>
          <p className="text-secondary mb-4">{config.description}</p>
          <form noValidate onSubmit={onSubmit}>
            {config.fields.map(field => {
              const id = `${formName}-${field.name}`
              const invalid = Boolean(errors[field.name])
              const rule = schema.properties[field.name]
              const attrs = {
                id, name: field.name, 'aria-invalid': invalid,
                'aria-describedby': invalid ? `${id}-error` : undefined,
                'aria-required': true,
              }
              return field.type === 'checkbox' ? (
                <div className="mb-4" key={id}>
                  <div className="form-check">
                    <input {...attrs} className={`form-check-input ${invalid ? 'is-invalid' : ''}`}
                      type="checkbox" checked={values[field.name]}
                      onChange={e => onChange(field.name, e.target.checked)} />
                    <label className="form-check-label" htmlFor={id}>{field.label}</label>
                  </div>
                  {invalid && <div id={`${id}-error`} className="text-danger small mt-1" role="alert">{errors[field.name]}</div>}
                </div>
              ) : (
                <div className="mb-3" key={id}>
                  <label className="form-label" htmlFor={id}>{field.label}</label>
                  {field.type === 'select' ? (
                    <select {...attrs} className={`form-select ${invalid ? 'is-invalid' : ''}`}
                      value={values[field.name]} onChange={e => onChange(field.name, e.target.value)}>
                      <option value="">Choose...</option>
                      {(field.options === 'categories' ? categories : field.options).map(option =>
                        <option key={option} value={option}>{option}</option>
                      )}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea {...attrs} rows={3} placeholder={field.placeholder}
                      className={`form-control ${invalid ? 'is-invalid' : ''}`}
                      value={values[field.name]} maxLength={rule.maxLength}
                      onChange={e => onChange(field.name, e.target.value)} />
                  ) : (
                    <input {...attrs} type={field.type} placeholder={field.placeholder}
                      className={`form-control ${invalid ? 'is-invalid' : ''}`}
                      value={values[field.name]}
                      min={rule.minimum} max={rule.maximum}
                      step={field.type === 'number' ? 1 : undefined}
                      maxLength={rule.maxLength}
                      onChange={e => onChange(field.name, e.target.value)} />
                  )}
                  {invalid && <div id={`${id}-error`} className="invalid-feedback d-block" role="alert">{errors[field.name]}</div>}
                </div>
              )
            })}
            {notice && <div role="status" className={`alert alert-${notice.type} py-2`}>{notice.text}</div>}
            <button disabled={busy} type="submit" className={`btn btn-${config.danger ? 'danger' : 'warning'} w-100 ${config.danger ? '' : 'fw-bold'}`}>
              {busy ? 'Submitting...' : config.action}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
