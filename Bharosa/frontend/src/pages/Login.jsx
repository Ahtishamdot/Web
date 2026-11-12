import { Link } from 'react-router-dom'

const roles = [
  { path: '/login/customer', name: 'Customer', text: 'Post tasks and find trusted help.' },
  { path: '/login/seller', name: 'Seller', text: 'List and manage your services.' },
  { path: '/login/admin', name: 'Admin', text: 'Manage categories, providers and users.' },
]

export default function Login() {
  return (
    <div className="container py-5">
      <h1 className="h2 fw-bold mb-4">Log in as</h1>
      <div className="row g-4">
        {roles.map((role) => (
          <div className="col-md-4" key={role.path}>
            <div className="card border-0 shadow-sm h-100 p-4">
              <h2 className="h5 fw-bold">{role.name}</h2>
              <p className="text-secondary">{role.text}</p>
              <Link to={role.path} className="btn btn-dark mt-auto">Continue as {role.name.toLowerCase()}</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
