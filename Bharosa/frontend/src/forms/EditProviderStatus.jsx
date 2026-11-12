import useRecordPrefill from '../hooks/useRecordPrefill.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.editProviderStatus   // used below for the dropdown options

export default function EditProviderStatus() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('editProviderStatus'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { providerId: '', status: '', notes: '' },
  })

  useRecordPrefill('editProviderStatus', 'users', 'providerId', reset, setMessage)

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('editProviderStatus', data)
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
        <h1 className="h3 fw-bold mb-1">Edit provider status</h1>
        <p className="text-secondary mb-4">Verify, suspend, or mark a provider as pending.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="providerId" className="form-label">Provider ID</label>
            <input id="providerId" type="number" className={errors.providerId ? 'form-control is-invalid' : 'form-control'} placeholder="2" {...register('providerId')} />
            <div className="invalid-feedback">{errors.providerId?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="status" className="form-label">New status</label>
            <select id="status" className={errors.status ? 'form-select is-invalid' : 'form-select'} {...register('status')}>
              <option value="">Choose...</option>
              {fields.status.schema.options.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.status?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="notes" className="form-label">Notes</label>
            <textarea id="notes" rows={3} className={errors.notes ? 'form-control is-invalid' : 'form-control'} placeholder="Reason for the change" {...register('notes')} />
            <div className="invalid-feedback">{errors.notes?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Submitting...' : 'Update status'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
