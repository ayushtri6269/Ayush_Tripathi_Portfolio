import React from 'react'

function Hero() {
  return (
    <section id="home" className="hero-gradient text-white min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInLeft">
              Hi, I'm Ayush Tripathi
            </h1>
            <h2 className="h3 mb-4">MERN Stack Developer | Data Science Enthusiast</h2>
            <p className="lead mb-4">
              Results-driven MERN Stack Developer with expertise in building scalable, 
              responsive web applications. Currently pursuing BCA in Data Science & AI.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <a href="#projects" className="btn btn-light btn-lg px-4">
                View My Work
              </a>
              <a href="#contact" className="btn btn-outline-light btn-lg px-4">
                Contact Me
              </a>
            </div>
            <div className="mt-4 d-flex gap-3 justify-content-center justify-content-lg-start">
              <a href="https://github.com/ayushtri6269" target="_blank" rel="noopener noreferrer" className="text-white social-icon">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/ayush-tripathi-1bb39b268" target="_blank" rel="noopener noreferrer" className="text-white social-icon">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="tel:+919918086269" className="text-white social-icon">
                <i className="bi bi-telephone"></i>
              </a>
              <a href="mailto:ayushtripathi2640@gmail.com" className="text-white social-icon">
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div className="position-relative">
              <img 
                src="https://via.placeholder.com/400x400/667eea/ffffff?text=AT" 
                alt="Ayush Tripathi" 
                className="img-fluid rounded-circle shadow-lg"
                style={{ maxWidth: '400px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
