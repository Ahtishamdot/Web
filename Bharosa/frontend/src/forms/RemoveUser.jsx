import useRecordPrefill from '../hooks/useRecordPrefill.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.removeUser   // used below for the dropdown options

export default function RemoveUser() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('removeUser'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { userId: '', reason: '', confirm: false },
  })

  useRecordPrefill('removeUser', 'users', 'userId', reset, setMessage)

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('removeUser', data)
      reset()
      setMessage({ ok: true, text: res.data.message })
    } catch (err) {
      // Show the backend's per-field errors under the matching inputs.
      for (const [name, text] of Object.entries(err.response?.data?.errors ?? {})) {
        setError(name, { type: 'server', message: text })
      }
      setMessage({ ok: false, text: err.response?.data?.message ?? 'Cannot reach the backend. Is it running?' })
    }
  }

  return (
    <div className="container py-4">
      <div className="card border-0 shadow-sm form-card mx-auto p-4">
        <h1 className="h3 fw-bold mb-1">Remove user</h1>
        <p className="text-secondary mb-4">Remove a user account from the platform.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="userId" className="form-label">User ID</label>
            <input id="userId" type="number" className={errors.userId ? 'form-control is-invalid' : 'form-control'} placeholder="3" {...register('userId')} />
            <div className="invalid-feedback">{errors.userId?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="reason" className="form-label">Reason</label>
            <select id="reason" className={errors.reason ? 'form-select is-invalid' : 'form-select'} {...register('reason')}>
              <option value="">Choose...</option>
              {fields.reason.schema.options.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.reason?.message}</div>
          </div>

          <div className="mb-3">
            <div className="form-check">
              <input id="confirm" type="checkbox" className={errors.confirm ? 'form-check-input is-invalid' : 'form-check-input'} {...register('confirm')} />
              <label htmlFor="confirm" className="form-check-label">I confirm I want to remove this user</label>
              <div className="invalid-feedback">{errors.confirm?.message}</div>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-danger w-100">
            {isSubmitting ? 'Submitting...' : 'Remove user'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
