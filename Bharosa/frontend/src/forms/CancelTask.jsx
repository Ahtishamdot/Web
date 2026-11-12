import useRecordPrefill from '../hooks/useRecordPrefill.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { submitForm } from '../api.js'
import { FORMS, formResolver } from '../schemas.js'

const { fields } = FORMS.cancelTask   // used below for the dropdown options

export default function CancelTask() {
  const [message, setMessage] = useState(null)

  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('cancelTask'),   // validates with the Zod rules in schemas.js
    mode: 'onBlur',
    defaultValues: { taskId: '', reason: '', confirm: false },
  })

  useRecordPrefill('cancelTask', 'tasks', 'taskId', reset, setMessage)

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await submitForm('cancelTask', data)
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
        <h1 className="h3 fw-bold mb-1">Cancel task</h1>
        <p className="text-secondary mb-4">Cancel a task you no longer need.</p>

        {message && <div className={`alert alert-${message.ok ? 'success' : 'danger'}`}>{message.text}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="taskId" className="form-label">Task ID</label>
            <input id="taskId" type="number" className={errors.taskId ? 'form-control is-invalid' : 'form-control'} placeholder="101" {...register('taskId')} />
            <div className="invalid-feedback">{errors.taskId?.message}</div>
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
              <label htmlFor="confirm" className="form-check-label">I confirm I want to cancel this task</label>
              <div className="invalid-feedback">{errors.confirm?.message}</div>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-danger w-100">
            {isSubmitting ? 'Submitting...' : 'Cancel task'}
          </button>
        </form>

        <div className="d-flex gap-4 mt-3"><Link to="/forms" className="small text-secondary">← Back to forms</Link><Link to="/records" className="small">View saved records (GET)</Link></div>
      </div>
    </div>
  )
}
