import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="py-4 border-top bg-white">
      <div className="container d-flex justify-content-between align-items-center">
        <Logo />
        <div className="text-secondary small">Pakistan's home services directory.</div>
      </div>
    </footer>
  )
}
