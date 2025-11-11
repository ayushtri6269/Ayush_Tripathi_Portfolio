import React from 'react'

function Certifications() {
  const certifications = [
    {
      title: 'Full Stack Development',
      issuer: 'Apna College',
      icon: 'bi-stack'
    },
    {
      title: 'Java With DSA',
      issuer: 'Apna College',
      icon: 'bi-code-square'
    },
    {
      title: 'IBM Cognos Analytics V11.1.x Reporting Essentials',
      issuer: 'IBM SkillsBuild',
      icon: 'bi-graph-up'
    },
    {
      title: 'IBM Cloud Essentials',
      issuer: 'IBM SkillsBuild',
      icon: 'bi-cloud'
    },
    {
      title: 'Python 101 for Data Science',
      issuer: 'IBM SkillsBuild',
      icon: 'bi-filetype-py'
    },
    {
      title: 'NoSQL and DBaaS 101',
      issuer: 'IBM SkillsBuild',
      icon: 'bi-database'
    }
  ]

  return (
    <section id="certifications" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center mb-5">
            <h2 className="display-5 fw-bold">Certifications</h2>
            <div className="bg-primary mx-auto mt-3" style={{ height: '4px', width: '80px' }}></div>
            <p className="lead mt-3 text-muted">Professional certifications and courses</p>
          </div>
        </div>

        <div className="row g-4">
          {certifications.map((cert, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <div className="d-flex align-items-start">
                  <i className={`bi ${cert.icon} display-5 text-primary me-3`}></i>
                  <div>
                    <h5 className="fw-bold mb-2">{cert.title}</h5>
                    <p className="text-muted mb-0">
                      <i className="bi bi-building me-2"></i>
                      {cert.issuer}
                    </p>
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

export default Certifications
