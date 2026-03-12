import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <h2>About Me</h2>
        <p>
          I am a full stack developer who works across backend and frontend to deliver useful
          products end-to-end. My core stack is Python, Django, and React.
        </p>
        <ul className="about-list">
          <li>Backend APIs with Python and Django</li>
          <li>Frontend apps with React</li>
          <li>Clean, maintainable full stack delivery</li>
        </ul>
      </div>
    </section>
  )
}

export default About
