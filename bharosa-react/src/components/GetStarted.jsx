import { useState } from 'react'
import { stakeholders } from '../formsConfig.js'
import DynamicForm from './DynamicForm.jsx'

export default function GetStarted() {
  const [sIndex, setSIndex] = useState(0)
  const [fIndex, setFIndex] = useState(0)

  const stakeholder = stakeholders[sIndex]
  const form = stakeholder.forms[fIndex]

  const pickStakeholder = (i) => {
    setSIndex(i)
    setFIndex(0)
  }

  return (
    <section className="py-5 bg-white border-top" id="get-started">
      <div className="container" style={{ maxWidth: 900 }}>
        <h2 className="fw-bold text-center mb-2">Get started</h2>
        <p className="text-center text-secondary mb-4">Whoever you are, there’s a place for you on Bharosa.</p>

        {/* Stakeholder picker */}
        <div className="row g-3 mb-4">
          {stakeholders.map((s, i) => {
            const active = i === sIndex
            return (
              <div className="col-12 col-md-4" key={s.id}>
                <button
                  type="button"
                  onClick={() => pickStakeholder(i)}
                  aria-pressed={active}
                  className={`card h-100 w-100 text-start p-3 border-2 ${active ? 'border-warning shadow-sm' : 'border-light-subtle'}`}
                >
                  <div className="fs-3">{s.icon}</div>
                  <div className="fw-bold">{s.label}</div>
                  <div className="small text-secondary">{s.blurb}</div>
                </button>
              </div>
            )
          })}
        </div>

        {/* Form tabs for the selected stakeholder */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-0 pt-3 px-3">
            <ul className="nav nav-tabs card-header-tabs flex-nowrap overflow-auto">
              {stakeholder.forms.map((f, i) => (
                <li className="nav-item" key={f.id}>
                  <button
                    type="button"
                    className={`nav-link text-nowrap ${i === fIndex ? 'active fw-bold' : 'text-secondary'}`}
                    onClick={() => setFIndex(i)}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-body p-4">
            <DynamicForm key={`${stakeholder.id}-${form.id}`} form={form} idPrefix={form.id} />
          </div>
        </div>
      </div>
    </section>
  )
}
