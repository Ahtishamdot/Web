import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { formResolver } from '../schemas.js'

export default function AddCategory() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('addCategory'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { name: '', icon: '', description: '' },
  })

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('addCategory', data)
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
        <h1 className="h3 fw-bold mb-1">Add category</h1>
        <p className="text-secondary mb-4">Add a new service category to the directory.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Category name</label>
            <input id="name" type="text" className={errors.name ? 'form-control is-invalid' : 'form-control'} placeholder="Painters" {...register('name')} />
            <div className="invalid-feedback">{errors.name?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="icon" className="form-label">Icon (emoji)</label>
            <input id="icon" type="text" className={errors.icon ? 'form-control is-invalid' : 'form-control'} placeholder="🎨" {...register('icon')} />
            <div className="invalid-feedback">{errors.icon?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea id="description" rows={3} className={errors.description ? 'form-control is-invalid' : 'form-control'} placeholder="Short description of the category" {...register('description')} />
            <div className="invalid-feedback">{errors.description?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Submitting...' : 'Add category'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
