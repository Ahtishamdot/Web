import { useState } from 'react'
import { stakeholders } from '../formsConfig.js'
import DynamicForm from './DynamicForm.jsx'

// Shown after login. Lets the user switch stakeholder, see that stakeholder's table and use its 3 forms.
export default function Dashboard({ roleId, onSwitch, onLogout }) {
  const [fIndex, setFIndex] = useState(0)

  const stakeholder = stakeholders.find((s) => s.id === roleId)
  const form = stakeholder.forms[fIndex]
  const { table } = stakeholder

  const switchRole = (id) => {
    setFIndex(0)
    onSwitch(id)
  }

  return (
    <section className="py-5 bg-white border-bottom" id="dashboard">
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold mb-0">{stakeholder.icon} {stakeholder.label} dashboard</h2>
          <button className="btn btn-sm btn-outline-dark" onClick={onLogout}>Log out</button>
        </div>

        {/* Switch between stakeholders */}
        <div className="btn-group mb-4">
          {stakeholders.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`btn ${s.id === roleId ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => switchRole(s.id)}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>

        {/* View table */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <h3 className="h5 fw-bold">{table.title}</h3>
            <div className="table-responsive">
              <table className="table table-striped mb-0">
                <thead>
                  <tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Form tabs */}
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
