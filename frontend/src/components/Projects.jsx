import React from 'react'

function Projects() {
  const projects = [
    {
      title: 'Unified Learning Lab',
      description: 'Comprehensive full-stack educational platform for learning data structures, algorithms, and ML. Features interactive visualizations, smart quiz system, and AI-powered chatbot.',
      tech: ['MERN Stack', 'Bootstrap', 'AI Integration', 'Interactive UI'],
      image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=Unified+Learning',
      github: '#',
      live: '#'
    },
    {
      title: 'Wander Lust',
      description: 'Modern accommodation booking platform that allows users to discover, list, and book unique stays around the world.',
      tech: ['Node.js', 'Express', 'Bootstrap', 'JavaScript'],
      image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Wander+Lust',
      github: '#',
      live: '#'
    },
    {
      title: 'Simon Says Game',
      description: 'Interactive memory game featuring progressive difficulty levels, sound effects, and visual feedback. Players repeat increasingly complex sequences with score tracking and high score persistence.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
      image: 'https://via.placeholder.com/400x300/f093fb/ffffff?text=Simon+Says',
      github: '#',
      live: '#'
    }
  ]

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center mb-5">
            <h2 className="display-5 fw-bold">My Projects</h2>
            <div className="bg-primary mx-auto mt-3" style={{ height: '4px', width: '80px' }}></div>
            <p className="lead mt-3 text-muted">Some of my recent work</p>
          </div>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="project-img-wrapper">
                  <img 
                    src={project.image} 
                    className="card-img-top" 
                    alt={project.title}
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text text-muted">{project.description}</p>
                  <div className="mb-3">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="badge bg-primary bg-opacity-10 text-primary me-2 mb-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="d-flex gap-2">
                    <a href={project.github} className="btn btn-outline-primary btn-sm flex-fill">
                      <i className="bi bi-github me-1"></i> Code
                    </a>
                    <a href={project.live} className="btn btn-primary btn-sm flex-fill">
                      <i className="bi bi-box-arrow-up-right me-1"></i> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
