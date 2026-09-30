import { useState } from 'react'

function Field({ field, id }) {
  const { name, label, type, options = [], required, col = 12, ...rest } = field
  const wrap = (children) => <div className={`col-12 col-md-${col}`}>{children}</div>
  const labelEl = (
    <label htmlFor={id} className="form-label fw-semibold">
      {label}
      {required && <span className="text-danger"> *</span>}
    </label>
  )

  if (type === 'select') {
    return wrap(
      <>
        {labelEl}
        <select id={id} name={name} className="form-select" required={required} defaultValue="">
          <option value="" disabled>Select…</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </>
    )
  }

  if (type === 'textarea') {
    return wrap(
      <>
        {labelEl}
        <textarea id={id} name={name} rows={3} className="form-control" required={required} placeholder={rest.placeholder} />
      </>
    )
  }

  if (type === 'radio') {
    return wrap(
      <>
        <div className="form-label fw-semibold">
          {label}{required && <span className="text-danger"> *</span>}
        </div>
        <div className="d-flex flex-wrap gap-3">
          {options.map((o, i) => (
            <div className="form-check" key={o}>
              <input className="form-check-input" type="radio" name={name} id={`${id}-${i}`} value={o} required={required} />
              <label className="form-check-label" htmlFor={`${id}-${i}`}>{o}</label>
            </div>
          ))}
        </div>
      </>
    )
  }

  if (type === 'checkboxes') {
    return wrap(
      <>
        <div className="form-label fw-semibold">
          {label}{required && <span className="text-danger"> *</span>}
        </div>
        <div className="d-flex flex-wrap gap-3">
          {options.map((o, i) => (
            <div className="form-check" key={o}>
              <input className="form-check-input" type="checkbox" name={name} id={`${id}-${i}`} value={o} />
              <label className="form-check-label" htmlFor={`${id}-${i}`}>{o}</label>
            </div>
          ))}
        </div>
      </>
    )
  }

  if (type === 'consent') {
    return wrap(
      <div className="form-check">
        <input className="form-check-input" type="checkbox" name={name} id={id} required={required} />
        <label className="form-check-label text-secondary" htmlFor={id}>{label}</label>
      </div>
    )
  }

  // text | email | tel | number | date
  return wrap(
    <>
      {labelEl}
      <input id={id} name={name} type={type} className="form-control" required={required} {...rest} />
    </>
  )
}

export default function DynamicForm({ form, idPrefix }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = {}
    for (const key of new Set(fd.keys())) {
      const all = fd.getAll(key)
      data[key] = all.length > 1 ? all : all[0]
    }
    // TODO: send `data` (with form.id) to your backend / form service here
    console.log('Form submitted:', form.id, data)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="alert alert-success mb-0">
        <p className="mb-3">{form.success}</p>
        <button className="btn btn-sm btn-outline-success" onClick={() => setSubmitted(false)}>
          Submit another response
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="h4 fw-bold">{form.title}</h3>
      <p className="text-secondary mb-3">{form.description}</p>
      {form.notice && <div className="alert alert-warning py-2 small">{form.notice}</div>}
      <div className="row g-3">
        {form.fields.map((f) => (
          <Field key={f.name} field={f} id={`${idPrefix}-${f.name}`} />
        ))}
      </div>
      <button type="submit" className="btn btn-warning px-4 mt-4">{form.submitLabel}</button>
    </form>
  )
}
