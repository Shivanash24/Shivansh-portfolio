import { useRef, useEffect } from 'react'
import './Skills.css'

const skills = [
  { name: 'React',       icon: '⚛️', level: 95, color: '#61dafb', cat: 'Frontend' },
  { name: 'JavaScript',  icon: '🟨', level: 92, color: '#f7df1e', cat: 'Frontend' },
  { name: 'HTML / CSS',  icon: '🎨', level: 96, color: '#e44d26', cat: 'Frontend' },
  { name: 'Next.js',     icon: '▲',  level: 82, color: '#fff',    cat: 'Frontend' },
  { name: 'Node.js',     icon: '🟢', level: 88, color: '#68a063', cat: 'Backend' },
  { name: 'Express.js',  icon: '⚡', level: 85, color: '#ccc',    cat: 'Backend' },
  { name: 'MongoDB',     icon: '🍃', level: 82, color: '#47a248', cat: 'Backend' },
  { name: 'REST APIs',   icon: '🔗', level: 90, color: '#00d4ff', cat: 'Backend' },
  { name: 'Shopify',     icon: '🛍️', level: 90, color: '#96bf48', cat: 'Shopify' },
  { name: 'Liquid',      icon: '💧', level: 85, color: '#96bf48', cat: 'Shopify' },
  { name: 'Remix',       icon: '🎸', level: 80, color: '#7c3aed', cat: 'Shopify' },
  { name: 'Git / GitHub',icon: '🐙', level: 92, color: '#fff',    cat: 'Tools' },
  { name: 'Figma',       icon: '🎯', level: 75, color: '#f24e1e', cat: 'Tools' },
  { name: 'Python',      icon: '🐍', level: 72, color: '#3776ab', cat: 'Tools' },
]

function SkillCard({ skill, delay }) {
  const barRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && barRef.current) {
        barRef.current.style.width = skill.level + '%'
      }
    }, { threshold: 0.4 })
    if (barRef.current) obs.observe(barRef.current.parentElement)
    return () => obs.disconnect()
  }, [skill.level])

  return (
    <div className="skill-card glass-card fade-in" style={{ transitionDelay: delay, '--skill-color': skill.color }}>
      <div className="skill-card__header">
        <span className="skill-card__icon">{skill.icon}</span>
        <div className="skill-card__info">
          <span className="skill-card__name">{skill.name}</span>
          <span className="skill-card__level">{skill.level}%</span>
        </div>
      </div>
      <div className="skill-card__bar-track">
        <div className="skill-card__bar-fill" ref={barRef} />
      </div>
      <span className="skill-card__cat">{skill.cat}</span>
    </div>
  )
}

const techCloud = ['TypeScript','Vite','Docker','Vercel','Redis','GraphQL','Tailwind','Webpack','ESLint','Prisma','AWS S3','Postman']

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      {/* BG orbs */}
      <div className="skills__orb skills__orb--1" aria-hidden="true" />
      <div className="skills__orb skills__orb--2" aria-hidden="true" />

      <div className="container">
        <div className="skills__header fade-in">
          <p className="section-label">Expertise</p>
          <h2 className="section-title">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="section-subtitle">
            A curated stack of technologies I use to build exceptional digital products.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={`${(i % 7) * 0.07}s`} />
          ))}
        </div>

        {/* Tech cloud */}
        <div className="skills__cloud fade-in">
          <p className="skills__cloud-label">Also familiar with:</p>
          <div className="skills__cloud-list">
            {techCloud.map(tech => (
              <span key={tech} className="badge skills__cloud-badge">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}