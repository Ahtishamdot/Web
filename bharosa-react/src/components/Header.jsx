import Logo from './Logo.jsx'

export default function Header({ onJoin }) {
  return (
    <header className="bg-white border-bottom py-3 sticky-top">
      <div className="container d-flex justify-content-between align-items-center">
        <Logo />

        <nav className="d-none d-md-flex gap-4">
          <a href="#how" className="text-secondary text-decoration-none">How it works</a>
          <a href="#categories" className="text-secondary text-decoration-none">Categories</a>
          <a href="#get-started" className="text-secondary text-decoration-none">Get started</a>
          <a href="#faq" className="text-secondary text-decoration-none">FAQ</a>
        </nav>

        <button className="btn btn-dark" onClick={onJoin}>Join the waitlist</button>
      </div>
    </header>
  )
}
