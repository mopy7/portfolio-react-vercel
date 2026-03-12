import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#hero">
          Muhammad P
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
