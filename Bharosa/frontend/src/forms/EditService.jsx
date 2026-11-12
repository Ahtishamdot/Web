import useRecordPrefill from '../hooks/useRecordPrefill.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.editService   // used below for the dropdown options

export default function EditService() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('editService'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { serviceId: '', price: '', availability: '', description: '' },
  })

  useRecordPrefill('editService', 'services', 'serviceId', reset, setMessage)

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('editService', data)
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
        <h1 className="h3 fw-bold mb-1">Edit service</h1>
        <p className="text-secondary mb-4">Change the price or availability of a listed service.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="serviceId" className="form-label">Service ID</label>
            <input id="serviceId" type="number" className={errors.serviceId ? 'form-control is-invalid' : 'form-control'} placeholder="201" {...register('serviceId')} />
            <div className="invalid-feedback">{errors.serviceId?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="price" className="form-label">New price (Rs)</label>
            <input id="price" type="number" className={errors.price ? 'form-control is-invalid' : 'form-control'} placeholder="2500" {...register('price')} />
            <div className="invalid-feedback">{errors.price?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="availability" className="form-label">Availability</label>
            <select id="availability" className={errors.availability ? 'form-select is-invalid' : 'form-select'} {...register('availability')}>
              <option value="">Choose...</option>
              {fields.availability.schema.options.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.availability?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Updated description</label>
            <textarea id="description" rows={3} className={errors.description ? 'form-control is-invalid' : 'form-control'} placeholder="What changed?" {...register('description')} />
            <div className="invalid-feedback">{errors.description?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Submitting...' : 'Save changes'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
