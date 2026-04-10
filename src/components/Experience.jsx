const experiences = [
  {
    title: 'ReactJS Developer (Frontend)',
    company: 'DOLF Technologies Pvt Ltd',
    period: 'Mar 2023 – Present',
    type: 'Full-time',
    highlights: [
      'Developed and optimized commercial back-office banking applications using React.js, Redux, and TypeScript, serving 10,000+ active users with zero critical UI bugs in production.',
      'Improved page load performance of a news/media web platform by ~40% through code splitting, lazy loading, and image optimization techniques.',
      'Built 15+ reusable, modular UI components following component-driven architecture, reducing cross-team development time by ~30%.',
      'Implemented complex form validations and business logic using React Hook Form, JSON schema, and custom hooks, reducing form-related bug reports by ~50%.',
      'Built responsive, accessible (WCAG 2.1 AA compliant) user interfaces ensuring seamless usability across devices and browsers.',
      'Collaborated with cross-functional teams of designers, QA, and backend engineers in an Agile/Scrum environment.',
    ],
    tags: ['React.js', 'Redux', 'TypeScript', 'WCAG', 'React Hook Form'],
  },
  {
    title: 'Software Engineer (Frontend/React.js)',
    company: 'Anthology Inc',
    period: 'Aug 2022 – Feb 2023',
    type: 'Full-time',
    highlights: [
      'Led the migration of a production EdTech application from AngularJS to React.js, reducing bundle size by ~35% and improving long-term maintainability.',
      'Built and enhanced frontend modules for the LearnUltra platform using React.js, TypeScript, HTML5, and CSS3, supporting 50,000+ concurrent users.',
      'Implemented course selection and payment workflows with seamless API integration, improving checkout completion rate.',
      'Resolved 100+ production issues and bugs as part of the support team, reducing average resolution time by ~25%.',
    ],
    tags: ['React.js', 'TypeScript', 'AngularJS', 'REST APIs', 'EdTech'],
  },
  {
    title: 'Software Engineer (Frontend/React.js)',
    company: 'Coforge',
    period: 'Sep 2021 – Jun 2022',
    type: 'Full-time',
    highlights: [
      'Built and maintained responsive, high-performance frontend applications using React.js and Next.js for on-demand banking services (GoNiyo Banking Application).',
      'Integrated Razorpay payment gateway and implemented secure authorization and validation flows, processing 5,000+ daily transactions.',
      'Ensured scalability and smooth user experience for a large user base through performance optimization and code reviews.',
      'Followed modern frontend tooling practices including Webpack configuration, ESLint, and Prettier.',
    ],
    tags: ['React.js', 'Next.js', 'Razorpay', 'Webpack', 'Banking'],
  },
  {
    title: 'Associate Software Engineer (Frontend)',
    company: 'MealFi Pvt Ltd',
    period: 'Jul 2020 – Aug 2021',
    type: 'Full-time',
    highlights: [
      'Developed the frontend of the official web application and e-commerce platform using React.js, Redux, and REST APIs, supporting online ordering for 1,000+ daily users.',
      'Designed and implemented user interface and experience utilizing HTML5, CSS3, and JavaScript, following UI/UX best practices.',
      'Supported UI bug fixes and feature implementation across multiple modules, contributing to 3 successful product releases.',
    ],
    tags: ['React.js', 'Redux', 'REST APIs', 'HTML5', 'CSS3'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Work <span>Experience</span></h2>
          <div className="section-line" />
        </div>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3 className="exp-title">{exp.title}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-type">{exp.type}</span>
                  </div>
                </div>
                <ul className="exp-highlights">
                  {exp.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
                <div className="exp-tags">
                  {exp.tags.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
