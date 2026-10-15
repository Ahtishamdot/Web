import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import FormsMenu from './FormsMenu.jsx'

export default function Header() {
  return (
    <header className="bg-white border-bottom py-3 sticky-top">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="text-dark text-decoration-none" aria-label="Bharosa home">
          <Logo />
        </Link>

        <nav className="d-none d-md-flex gap-4">
          <Link to="/#how" className="text-secondary text-decoration-none">How it works</Link>
          <Link to="/#categories" className="text-secondary text-decoration-none">Categories</Link>
          <Link to="/#faq" className="text-secondary text-decoration-none">FAQ</Link>
        </nav>

        <FormsMenu />
      </div>
    </header>
  )
}
