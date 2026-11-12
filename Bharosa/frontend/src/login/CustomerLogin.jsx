import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { loginUser } from '../api.js'
import { formResolver } from '../schemas.js'
import { useAuth } from '../auth/AuthContext.jsx'

export default function CustomerLogin() {
  const [message, setMessage] = useState(null)
  const { login } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: formResolver('login'),   // same Zod validation as the other forms
    mode: 'onBlur',
    defaultValues: { email: '', password: '' },
  })

  // Runs only when validation passes.
  async function onSubmit(data) {
    setMessage(null)
    try {
      const res = await loginUser(data.email, data.password, 'customer')
      login(res.data.user, res.data.token)      // remember the user
      navigate('/forms')        // go to their forms
    } catch (err) {
      for (const [name, text] of Object.entries(err.response?.data?.errors ?? {})) {
        setError(name, { type: 'server', message: text })
      }
      setMessage(err.response?.data?.message ?? 'Cannot reach the backend. Is it running?')
    }
  }

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-sm form-card mx-auto p-4">
        <h1 className="h3 fw-bold mb-1">Customer login</h1>
        <p className="text-secondary mb-4">Log in to post and manage your tasks.</p>

        {message && <div className="alert alert-danger">{message}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input id="email" type="email" autoComplete="username" className={errors.email ? 'form-control is-invalid' : 'form-control'} placeholder="you@example.com" {...register('email')} />
            <div className="invalid-feedback">{errors.email?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input id="password" type="password" autoComplete="current-password" className={errors.password ? 'form-control is-invalid' : 'form-control'} {...register('password')} />
            <div className="invalid-feedback">{errors.password?.message}</div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-warning fw-bold w-100">
            {isSubmitting ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="small text-secondary mt-3 mb-1">Demo account: customer@bharosa.pk / customer123</p>
        <Link to="/login" className="small text-secondary">← Choose a different role</Link>
      </div>
    </div>
  )
}
