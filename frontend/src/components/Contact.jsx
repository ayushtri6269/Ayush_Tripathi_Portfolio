import React, { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center mb-5">
            <h2 className="display-5 fw-bold">Get In Touch</h2>
            <div className="bg-primary mx-auto mt-3" style={{ height: '4px', width: '80px' }}></div>
            <p className="lead mt-3 text-muted">Let's work together on your next project</p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="bi bi-geo-alt-fill display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Location</h5>
              <p className="text-muted mb-0">Lucknow, Uttar Pradesh, India</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="bi bi-envelope-fill display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Email</h5>
              <p className="text-muted mb-0">ayushtripathi2640@gmail.com</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="bi bi-telephone-fill display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Phone</h5>
              <p className="text-muted mb-0">+91 9918086269</p>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-lg-8 mx-auto">
            <div className="card border-0 shadow">
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">Your Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">Your Email</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea 
                        className="form-control" 
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-primary btn-lg w-100">
                        <i className="bi bi-send me-2"></i>Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
