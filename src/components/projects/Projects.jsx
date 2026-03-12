import './Projects.css'

const projectItems = [
  {
    title: 'Expense Tracker',
    description:
      'A personal finance tracking app for managing expenses and monitoring spending habits.',
    stack: 'React, JavaScript, CSS',
    link: 'https://github.com/mopy7/expense-tracker',
  },
  {
    title: 'Know Your Weather',
    description:
      'A weather app that fetches current conditions and presents clear forecasts by location.',
    stack: 'React, API Integration, CSS',
    link: 'https://github.com/mopy7/know-your-weather',
  },
  {
    title: 'To-Do List',
    description:
      'A task management app to add, update, and track daily to-dos with a simple interface.',
    stack: 'React, State Management, UI',
    link: 'https://github.com/mopy7/to-do-list-dot',
  },
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects-heading">
          <h2>Projects</h2>
          <p>A few recent builds that highlight product thinking and frontend execution.</p>
        </div>
        <div className="projects-grid">
          {projectItems.map((project) => (
            <article key={project.title} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-stack">{project.stack}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title}`}
              >
                View Project
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
