import React from 'react'

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center mb-5">
            <h2 className="display-5 fw-bold">About Me</h2>
            <div className="bg-primary mx-auto mt-3" style={{ height: '4px', width: '80px' }}></div>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img 
              src="https://via.placeholder.com/500x400/f8f9fa/667eea?text=Workspace" 
              alt="About Me" 
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-lg-6">
            <h3 className="h2 mb-4">MERN Stack Developer & Problem Solver</h3>
            <p className="lead mb-4">
              Results-driven MERN Stack Developer with hands-on experience in designing and developing 
              scalable, responsive, and user-centric web applications. Proficient in React.js, Node.js, 
              Express.js, and MongoDB with strong knowledge of RESTful APIs, authentication, and deployment.
            </p>
            <p className="mb-4">
              Currently pursuing Bachelor of Computer Applications in Data Science & Artificial Intelligence 
              at Babu Banarasi Das University, Lucknow (2023-2026). Skilled at solving problems, writing 
              clean and maintainable code, and collaborating within Agile teams.
            </p>
            <div className="row g-3">
              <div className="col-md-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                  <div>
                    <h5 className="mb-0">Clean Code</h5>
                    <small className="text-muted">Maintainable & Scalable</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                  <div>
                    <h5 className="mb-0">Responsive Design</h5>
                    <small className="text-muted">Mobile-First Approach</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                  <div>
                    <h5 className="mb-0">Fast Performance</h5>
                    <small className="text-muted">Optimized Solutions</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                  <div>
                    <h5 className="mb-0">User-Centric</h5>
                    <small className="text-muted">Great UX/UI</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
