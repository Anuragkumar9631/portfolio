const projects = [
  {
    title: 'MealFi Cloud Kitchen Platform',
    description:
      'A full-featured cloud kitchen e-commerce platform enabling online food ordering with cart management, real-time order tracking, and payment processing for 1,000+ daily users.',
    tech: ['React.js', 'Redux', 'REST APIs', 'HTML5', 'CSS3'],
    highlights: ['Online food ordering', 'Cart management', 'Real-time order tracking', 'Payment processing'],
    icon: '🍽️',
    gradient: 'grad-orange',
  },
  {
    title: 'GoNiyo Online Payment App',
    description:
      'An online payment web application facilitating seamless transactions, user onboarding, and engagement with secure payment gateway integration, processing 5,000+ daily transactions.',
    tech: ['React.js', 'Next.js', 'Razorpay', 'REST APIs'],
    highlights: ['Secure payment gateway', 'User onboarding', '5,000+ daily transactions', 'Authorization flows'],
    icon: '💳',
    gradient: 'grad-blue',
  },
  {
    title: 'Gaming Central',
    description:
      'An interactive gaming application leveraging 3D Model Viewer technology in React, delivering immersive visual experiences with smooth 3D rendering.',
    tech: ['React.js', 'Three.js', '3D Model Viewer'],
    highlights: ['3D model rendering', 'Immersive UI', 'Interactive experience', 'Three.js integration'],
    icon: '🎮',
    gradient: 'grad-purple',
  },
  {
    title: 'Shippin Courier Application',
    description:
      'A courier management application for local logistics with responsive frontend interfaces for order tracking and delivery management.',
    tech: ['React.js', 'JavaScript', 'REST APIs'],
    highlights: ['Order tracking', 'Delivery management', 'Responsive UI', 'Logistics workflow'],
    icon: '📦',
    gradient: 'grad-green',
  },
  {
    title: 'Banking Back-Office Suite',
    description:
      'Commercial back-office banking application serving 10,000+ active users. Achieved ~40% performance improvement through code splitting and lazy loading.',
    tech: ['React.js', 'Redux', 'TypeScript', 'React Hook Form'],
    highlights: ['10,000+ active users', '40% perf improvement', 'Zero critical UI bugs', 'WCAG 2.1 AA'],
    icon: '🏦',
    gradient: 'grad-teal',
  },
  {
    title: 'LearnUltra EdTech Platform',
    description:
      'Frontend modules for the LearnUltra EdTech platform supporting 50,000+ concurrent users. Led migration from AngularJS to React.js, reducing bundle size by ~35%.',
    tech: ['React.js', 'TypeScript', 'HTML5', 'CSS3'],
    highlights: ['50,000+ concurrent users', '35% bundle reduction', 'AngularJS → React migration', 'Payment workflows'],
    icon: '🎓',
    gradient: 'grad-pink',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Key <span>Projects</span></h2>
          <div className="section-line" />
        </div>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.title} className={`project-card ${project.gradient}`}>
              <div className="project-icon">{project.icon}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="project-highlights">
                {project.highlights.map(h => (
                  <li key={h}>
                    <span className="highlight-dot" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="project-tech">
                {project.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
