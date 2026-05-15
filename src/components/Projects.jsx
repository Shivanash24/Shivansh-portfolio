import { useRef } from 'react'
import { Sparkles, BarChart3, Star, Lock } from 'lucide-react'
import thumbHostVault from '../assets/project-hostvault.png'
import thumbNavbar    from '../assets/project-navbar.png'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'HostVault',
    subtitle: 'Premium Hosting SaaS',
    description: 'A high-performance cloud hosting dashboard featuring real-time server monitoring, automated deployments, and a sleek glassmorphism management interface.',
    tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    image: thumbHostVault,
    accent: '#8b5cf6',
    live: 'https://hostvault.online',
    github: '#',
    featured: true,
    size: 'large',
  },
  {
    id: 2,
    title: 'Navbar Builder Pro',
    subtitle: 'Shopify Embedded SaaS',
    description: 'An advanced Shopify application allowing merchants to design premium, conversion-focused navigation bars with live previews and dynamic theme injection.',
    tech: ['Remix', 'Shopify API', 'Polaris', 'Node.js'],
    image: thumbNavbar,
    accent: '#00ff88',
    live: '#',
    github: '#',
    featured: true,
    size: 'large',
  },
  {
    id: 3,
    title: 'Studio Himmat',
    subtitle: 'Luxury Fashion Store',
    description: 'A high-end e-commerce experience for a luxury fashion brand, featuring cinematic animations, complex filtering, and an immersive visual storytelling layout.',
    tech: ['React', 'GSAP', 'Shopify Storefront', 'CSS'],
    emoji: Sparkles,
    accent: '#ff006e',
    live: 'https://studiohimmat.com',
    github: '#',
    featured: false,
    size: 'small',
  },
  {
    id: 4,
    title: 'TechFlow Dashboard',
    subtitle: 'Internal Analytics Tool',
    description: 'Internal tool for tech companies to track deployment health, team velocity, and infrastructure costs with automated reporting and Slack integrations.',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind', 'Recharts'],
    emoji: BarChart3,
    accent: '#00d4ff',
    live: '#',
    github: '#',
    featured: false,
    size: 'small',
  },
]

import { motion, useMotionValue, useTransform } from 'framer-motion';

function ProjectCard({ project, delay }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [15, -15]);
  const rotateY = useTransform(x, [0, 1], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    
    // Spotlight variables
    const spotX = ((e.clientX - rect.left) / rect.width) * 100;
    const spotY = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--spotlight-x', spotX + '%');
    e.currentTarget.style.setProperty('--spotlight-y', spotY + '%');
    e.currentTarget.style.setProperty('--spotlight-opacity', '1');

    // 3D Tilt variables
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width;
    const yPct = mouseY / rect.height;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.setProperty('--spotlight-opacity', '0');
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.article
      className={`project-card glass-card${project.featured ? ' project-card--featured' : ''}${project.size === 'large' ? ' project-card--large' : ''}`}
      style={{ 
        '--project-accent': project.accent,
        rotateX,
        rotateY,
        transformPerspective: 1000
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: parseFloat(delay) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight overlay */}
      <div className="project-card__spotlight" aria-hidden="true" />

      {/* Emoji / header */}
      <div className="project-card__media">
        {project.image ? (
          <img src={project.image} alt={project.title} className="project-card__image" />
        ) : (
          <div className="project-card__emoji-wrap">
            <project.emoji className="project-card__emoji" size={48} strokeWidth={1.5} />
            <div className="project-card__emoji-glow" />
          </div>
        )}
        {project.featured && <span className="project-card__badge"><Star size={12} fill="currentColor" /> Featured</span>}
      </div>

      <div className="project-card__content">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tech">
          {project.tech.map(t => (
            <span key={t} className="project-card__tech-tag" style={{ '--tag-color': project.accent }}>{t}</span>
          ))}
        </div>

        <div className="project-card__actions">
          {project.live !== '#' ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-card__btn btn-primary">
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
              Live Demo
            </a>
          ) : (
            <span className="project-card__private"><Lock size={12} /> Private</span>
          )}
          <a href={project.github} className="project-card__btn btn-secondary" aria-label={`${project.title} GitHub`}>
            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
            Source
          </a>
        </div>
      </div>

      {/* Accent border bottom */}
      <div className="project-card__accent-line" />
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects__header fade-in">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects I've built — from SaaS platforms to Shopify apps to full-stack systems.
          </p>
        </div>

        <div className="projects__bento">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={`${(i % 4) * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}