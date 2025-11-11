import React from 'react'

function Skills() {
  const skills = [
    { name: 'React.js', icon: 'bi-code-slash', level: 90 },
    { name: 'JavaScript', icon: 'bi-filetype-js', level: 85 },
    { name: 'Node.js', icon: 'bi-server', level: 85 },
    { name: 'TypeScript', icon: 'bi-filetype-tsx', level: 75 },
    { name: 'Express.js', icon: 'bi-layers', level: 85 },
    { name: 'MongoDB', icon: 'bi-database', level: 80 },
    { name: 'HTML5/CSS', icon: 'bi-filetype-html', level: 95 },
    { name: 'Bootstrap', icon: 'bi-bootstrap', level: 90 },
    { name: 'Tailwind CSS', icon: 'bi-palette', level: 85 },
    { name: 'SQL', icon: 'bi-database-fill', level: 75 },
    { name: 'Java', icon: 'bi-code-square', level: 80 },
    { name: 'Python', icon: 'bi-filetype-py', level: 75 },
  ]

  const tools = [
    'Git', 'GitHub', 'Postman', 'Render', 
    'Vercel', 'Netlify', 'Azure', 'AWS', 
    'Linux', 'PowerBI', 'Tableau', 'IBM Cognos'
  ]

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center mb-5">
            <h2 className="display-5 fw-bold">My Skills</h2>
            <div className="bg-primary mx-auto mt-3" style={{ height: '4px', width: '80px' }}></div>
            <p className="lead mt-3 text-muted">Technologies and tools I work with</p>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-lg-12">
            <h3 className="h4 mb-4 text-center">Technical Skills</h3>
            <div className="row g-4">
              {skills.map((skill, index) => (
                <div key={index} className="col-md-6 col-lg-3">
                  <div className="card h-100 border-0 shadow-sm text-center p-4">
                    <i className={`bi ${skill.icon} display-4 text-primary mb-3`}></i>
                    <h5 className="mb-3">{skill.name}</h5>
                    <div className="progress" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-primary" 
                        role="progressbar" 
                        style={{ width: `${skill.level}%` }}
                        aria-valuenow={skill.level} 
                        aria-valuemin="0" 
                        aria-valuemax="100"
                      ></div>
                    </div>
                    <small className="text-muted mt-2">{skill.level}%</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <h3 className="h4 mb-4 text-center">Tools & Technologies</h3>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              {tools.map((tool, index) => (
                <span 
                  key={index} 
                  className="badge bg-primary bg-opacity-10 text-primary fs-6 px-4 py-3 skill-badge"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
