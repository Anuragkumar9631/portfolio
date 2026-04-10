export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Education & <span>Certifications</span></h2>
          <div className="section-line" />
        </div>
        <div className="edu-grid">
          <div className="edu-card">
            <div className="edu-icon">🎓</div>
            <div className="edu-content">
              <span className="edu-badge">Degree</span>
              <h3>B.Tech – Electrical Engineering</h3>
              <p className="edu-institute">West Bengal University of Technology (WBUT)</p>
              <div className="edu-meta">
                <span className="edu-year">Graduated 2020</span>
                <span className="edu-cgpa">CGPA: 7.1 / 10</span>
              </div>
            </div>
          </div>
          <div className="edu-card">
            <div className="edu-icon">🏆</div>
            <div className="edu-content">
              <span className="edu-badge cert">Certification</span>
              <h3>Web Development Certificate</h3>
              <p className="edu-institute">Udemy</p>
              <div className="edu-meta">
                <span className="edu-year">Online Course</span>
                <span className="edu-cgpa">Full-Stack Web Dev</span>
              </div>
            </div>
          </div>
        </div>

        <div className="resume-cta">
          <div className="resume-cta-content">
            <div className="resume-cta-text">
              <h3>Want to know more about my work?</h3>
              <p>Download my full resume to see detailed experience, skills, and achievements.</p>
            </div>
            <a href="/ResumeAk04.pdf" target="_blank" rel="noreferrer" className="resume-download-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
