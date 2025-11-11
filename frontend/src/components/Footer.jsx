import React from 'react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-code-slash me-2"></i>Ayush Tripathi
            </h5>
            <p className="text-muted">
              MERN Stack Developer passionate about creating scalable and user-centric web applications.
            </p>
          </div>
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#home" className="text-muted text-decoration-none">
                  <i className="bi bi-chevron-right"></i> Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#about" className="text-muted text-decoration-none">
                  <i className="bi bi-chevron-right"></i> About
                </a>
              </li>
              <li className="mb-2">
                <a href="#projects" className="text-muted text-decoration-none">
                  <i className="bi bi-chevron-right"></i> Projects
                </a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="text-muted text-decoration-none">
                  <i className="bi bi-chevron-right"></i> Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">Connect With Me</h5>
            <div className="d-flex gap-3 mb-3">
              <a href="https://github.com/ayushtri6269" target="_blank" rel="noopener noreferrer" className="text-white social-icon">
                <i className="bi bi-github fs-4"></i>
              </a>
              <a href="https://www.linkedin.com/in/ayush-tripathi-1bb39b268" target="_blank" rel="noopener noreferrer" className="text-white social-icon">
                <i className="bi bi-linkedin fs-4"></i>
              </a>
              <a href="tel:+919918086269" className="text-white social-icon">
                <i className="bi bi-telephone fs-4"></i>
              </a>
              <a href="mailto:ayushtripathi2640@gmail.com" className="text-white social-icon">
                <i className="bi bi-envelope fs-4"></i>
              </a>
            </div>
            <p className="text-muted small">
              Feel free to reach out for collaborations or just a friendly chat!
            </p>
          </div>
        </div>
        <hr className="my-4 bg-secondary" />
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-0 text-muted">
              &copy; {currentYear} Ayush Tripathi. All rights reserved. Built with React & Bootstrap
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
