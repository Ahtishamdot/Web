import useCategories from '../hooks/useCategories.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.postTask   // used below for the dropdown options

export default function PostTask() {
  const [message, setMessage] = useState(null)
  const categories = useCategories()

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('postTask'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { title: '', category: '', city: '', budget: '', details: '' },
  })

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('postTask', data)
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
        <h1 className="h3 fw-bold mb-1">Post a task</h1>
        <p className="text-secondary mb-4">Tell us what you need done.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Task title</label>
            <input id="title" type="text" className={errors.title ? 'form-control is-invalid' : 'form-control'} placeholder="Fix kitchen tap" {...register('title')} />
            <div className="invalid-feedback">{errors.title?.message}</div>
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
            <label htmlFor="city" className="form-label">City</label>
            <select id="city" className={errors.city ? 'form-select is-invalid' : 'form-select'} {...register('city')}>
              <option value="">Choose...</option>
              {fields.city.schema.options.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.city?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="budget" className="form-label">Budget (Rs)</label>
            <input id="budget" type="number" className={errors.budget ? 'form-control is-invalid' : 'form-control'} placeholder="1500" {...register('budget')} />
            <div className="invalid-feedback">{errors.budget?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="details" className="form-label">Details</label>
            <textarea id="details" rows={3} className={errors.details ? 'form-control is-invalid' : 'form-control'} placeholder="Describe the job" {...register('details')} />
            <div className="invalid-feedback">{errors.details?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Submitting...' : 'Post task'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
