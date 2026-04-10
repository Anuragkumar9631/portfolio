const skillGroups = [
  {
    category: 'Frontend',
    icon: '🖥️',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'Redux / Context API', level: 90 },
      { name: 'Next.js', level: 80 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Sass / SCSS', level: 85 },
      { name: 'Material UI / Bootstrap', level: 82 },
    ],
  },
  {
    category: 'Build & Tools',
    icon: '🔧',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Webpack / Babel', level: 80 },
      { name: 'npm / yarn', level: 88 },
      { name: 'Docker', level: 65 },
      { name: 'Figma', level: 75 },
      { name: 'JIRA / Agile', level: 85 },
    ],
  },
  {
    category: 'Backend & Database',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 70 },
      { name: 'RESTful APIs', level: 90 },
      { name: 'MongoDB', level: 65 },
      { name: 'Java', level: 55 },
      { name: 'Python', level: 55 },
    ],
  },
  {
    category: 'Testing',
    icon: '🧪',
    skills: [
      { name: 'Jest', level: 80 },
      { name: 'React Testing Library', level: 75 },
      { name: 'Manual Testing', level: 85 },
      { name: 'Debugging', level: 90 },
    ],
  },
]

function SkillBar({ name, level }) {
  return (
    <div className="skill-bar-item">
      <div className="skill-bar-header">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ '--skill-level': `${level}%` }} />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <div className="section-line" />
        </div>
        <div className="skills-grid">
          {skillGroups.map(group => (
            <div key={group.category} className="skill-card">
              <h3 className="skill-category">
                <span className="skill-icon">{group.icon}</span>
                {group.category}
              </h3>
              <div className="skill-bars">
                {group.skills.map(s => (
                  <SkillBar key={s.name} {...s} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
