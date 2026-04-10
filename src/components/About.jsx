export default function About() {
  const stats = [
    { value: '4+', label: 'Years Experience' },
    { value: '15+', label: 'Reusable Components Built' },
    { value: '100+', label: 'Production Bugs Resolved' },
    { value: '4', label: 'Companies Worked' },
  ]

  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="section-line" />
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I&apos;m a <strong>ReactJS Developer & Frontend Engineer</strong> based in Bengaluru, India, with
              4+ years of hands-on experience crafting scalable Single Page Applications that users love.
            </p>
            <p>
              My expertise spans <strong>React.js, Redux, TypeScript, and Next.js</strong>, with a strong focus
              on performance optimization, accessibility (WCAG 2.1 AA), and component-driven architecture. I&apos;ve
              delivered across banking, EdTech, e-commerce, and SaaS domains.
            </p>
            <p>
              I thrive in Agile environments, collaborating with designers, QA engineers, and backend teams to ship
              pixel-perfect, accessible interfaces that drive real business outcomes.
            </p>
            <div className="about-links">
              <a href="/ResumeAk04.pdf" target="_blank" rel="noreferrer" className="btn-primary">
                Download Resume
              </a>
              <a href="mailto:anuragkssingh7@gmail.com" className="btn-secondary">
                anuragkssingh7@gmail.com
              </a>
            </div>
          </div>
          <div className="about-stats">
            {stats.map(s => (
              <div key={s.label} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
