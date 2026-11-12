import useCategories from '../hooks/useCategories.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.addService   // used below for the dropdown options

export default function AddService() {
  const [message, setMessage] = useState(null)
  const categories = useCategories()

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('addService'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { name: '', category: '', price: '', availability: '', description: '' },
  })

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('addService', data)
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
        <h1 className="h3 fw-bold mb-1">Add service</h1>
        <p className="text-secondary mb-4">List a new service on your profile.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Service name</label>
            <input id="name" type="text" className={errors.name ? 'form-control is-invalid' : 'form-control'} placeholder="Electrical wiring repair" {...register('name')} />
            <div className="invalid-feedback">{errors.name?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <select id="category" className={errors.category ? 'form-select is-invalid' : 'form-select'} {...register('category')}>
              <option value="">Choose...</option>
              {categories.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.category?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="price" className="form-label">Price (Rs)</label>
            <input id="price" type="number" className={errors.price ? 'form-control is-invalid' : 'form-control'} placeholder="2000" {...register('price')} />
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
            <label htmlFor="description" className="form-label">Description</label>
            <textarea id="description" rows={3} className={errors.description ? 'form-control is-invalid' : 'form-control'} placeholder="Short description of the service" {...register('description')} />
            <div className="invalid-feedback">{errors.description?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Submitting...' : 'Add service'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
