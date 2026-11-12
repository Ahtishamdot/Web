import useRecordPrefill from '../hooks/useRecordPrefill.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.updateTask   // used below for the dropdown options

export default function UpdateTask() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('updateTask'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { taskId: '', budget: '', status: '', details: '' },
  })

  useRecordPrefill('updateTask', 'tasks', 'taskId', reset, setMessage)

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('updateTask', data)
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
        <h1 className="h3 fw-bold mb-1">Update task</h1>
        <p className="text-secondary mb-4">Change the details of a task you already posted.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="taskId" className="form-label">Task ID</label>
            <input id="taskId" type="number" className={errors.taskId ? 'form-control is-invalid' : 'form-control'} placeholder="101" {...register('taskId')} />
            <div className="invalid-feedback">{errors.taskId?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="budget" className="form-label">New budget (Rs)</label>
            <input id="budget" type="number" className={errors.budget ? 'form-control is-invalid' : 'form-control'} placeholder="2000" {...register('budget')} />
            <div className="invalid-feedback">{errors.budget?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="status" className="form-label">Status</label>
            <select id="status" className={errors.status ? 'form-select is-invalid' : 'form-select'} {...register('status')}>
              <option value="">Choose...</option>
              {fields.status.schema.options.map((option) => <option key={option}>{option}</option>)}
            </select>
            <div className="invalid-feedback">{errors.status?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="details" className="form-label">Updated details</label>
            <textarea id="details" rows={3} className={errors.details ? 'form-control is-invalid' : 'form-control'} placeholder="What changed?" {...register('details')} />
            <div className="invalid-feedback">{errors.details?.message}</div>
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
