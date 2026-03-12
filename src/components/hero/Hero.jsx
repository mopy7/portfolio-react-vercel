import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">Python Django React Full Stack Developer</p>
          <h1>Hi, I&apos;m Muhammad P.</h1>
          <p className="hero-copy">
            I build practical web applications with Python, Django, and React, focused on
            clean architecture, responsive UI, and maintainable code.
          </p>
          <div className="hero-actions">
            <a href="#about" className="btn btn-primary">
              Learn More
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get In Touch
            </a>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <p>Available for freelance and full-time opportunities.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
