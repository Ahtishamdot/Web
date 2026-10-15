import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="bg-white border-bottom py-3 sticky-top">
      <div className="container d-flex justify-content-between align-items-center">
        <Logo />

        <nav className="d-none d-md-flex gap-4">
          <a href="#how" className="text-secondary text-decoration-none">How it works</a>
          <a href="#categories" className="text-secondary text-decoration-none">Categories</a>
          <a href="#faq" className="text-secondary text-decoration-none">FAQ</a>
          <a href="#customer" className="text-secondary text-decoration-none">Customer</a>
          <a href="#provider" className="text-secondary text-decoration-none">Provider</a>
          <a href="#admin" className="text-secondary text-decoration-none">Admin</a>
        </nav>

        <a href="#customer" className="btn btn-dark">Forms</a>
      </div>
    </header>
  )
}
