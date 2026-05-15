import { useRef, useEffect, useState, useMemo } from 'react'
import { 
  Atom, Code2, FileCode, Layers, Server, 
  Zap, Database, Link as LinkIcon, ShoppingBag, 
  Droplets, Music, GitBranch, PenTool, Terminal, Target 
} from 'lucide-react'
import './Skills.css'

const skills = [
  { name: 'React',       icon: Atom,         level: 95, color: '#61dafb', cat: 'Frontend' },
  { name: 'JavaScript',  icon: Code2,        level: 92, color: '#f7df1e', cat: 'Frontend' },
  { name: 'HTML / CSS',  icon: FileCode,     level: 96, color: '#e44d26', cat: 'Frontend' },
  { name: 'Next.js',     icon: Layers,       level: 82, color: '#fff',    cat: 'Frontend' },
  { name: 'Node.js',     icon: Server,       level: 88, color: '#68a063', cat: 'Backend' },
  { name: 'Express.js',  icon: Zap,          level: 85, color: '#ccc',    cat: 'Backend' },
  { name: 'MongoDB',     icon: Database,     level: 82, color: '#47a248', cat: 'Backend' },
  { name: 'REST APIs',   icon: LinkIcon,     level: 90, color: '#00d4ff', cat: 'Backend' },
  { name: 'Shopify',     icon: ShoppingBag,  level: 90, color: '#96bf48', cat: 'Shopify' },
  { name: 'Liquid',      icon: Droplets,     level: 85, color: '#96bf48', cat: 'Shopify' },
  { name: 'Remix',       icon: Music,        level: 80, color: '#7c3aed', cat: 'Shopify' },
  { name: 'Git / GitHub',icon: GitBranch,    level: 92, color: '#fff',    cat: 'Tools' },
  { name: 'Figma',       icon: PenTool,      level: 75, color: '#f24e1e', cat: 'Tools' },
  { name: 'Python',      icon: Terminal,     level: 72, color: '#3776ab', cat: 'Tools' },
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
        <skill.icon className="skill-card__icon" size={24} />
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

import { Canvas, useFrame } from '@react-three/fiber'
import { Text, TrackballControls } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

function Word({ children, ...props }) {
  const color = new THREE.Color()
  const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false }
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const over = (e) => (e.stopPropagation(), setHovered(true))
  const out = () => setHovered(false)
  
  useFrame(() => {
    if (ref.current) {
      ref.current.material.color.lerp(color.set(hovered ? '#00d4ff' : '#8b5cf6'), 0.1)
    }
  })
  
  return (
    <Text ref={ref} onPointerOver={over} onPointerOut={out} {...props} {...fontProps}>
      {children}
    </Text>
  )
}

function Cloud({ count = 8, radius = 20 }) {
  const words = useMemo(() => {
    const temp = []
    const spherical = new THREE.Spherical()
    const phiSpan = Math.PI / (count + 1)
    const thetaSpan = (Math.PI * 2) / count
    const skillsList = [...skills.map(s => s.name), ...techCloud]
    
    let index = 0
    for (let i = 1; i < count + 1; i++) {
      for (let j = 0; j < count; j++) {
        temp.push([new THREE.Vector3().setFromSpherical(spherical.set(radius, phiSpan * i, thetaSpan * j)), skillsList[index % skillsList.length]])
        index++
      }
    }
    return temp
  }, [count, radius])
  
  const ref = useRef()
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta / 5
      ref.current.rotation.x -= delta / 7
    }
  })

  return (
    <group ref={ref}>
      {words.map(([pos, word], index) => <Word key={index} position={pos}>{word}</Word>)}
    </group>
  )
}

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      {/* BG orbs */}
      <div className="skills__orb skills__orb--1" aria-hidden="true" />
      <div className="skills__orb skills__orb--2" aria-hidden="true" />

      <div className="container">
        <motion.div 
          className="skills__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Expertise</p>
          <h2 className="section-title">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="section-subtitle">
            A curated stack of technologies I use to build exceptional digital products.
          </p>
        </motion.div>

        <div className="skills__layout" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '40px' }}>
          <div className="skills__grid" style={{ flex: '1 1 500px' }}>
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} delay={`${(i % 7) * 0.07}s`} />
            ))}
          </div>
          
          <motion.div 
            className="skills__sphere-container" 
            style={{ flex: '1 1 400px', height: '500px', minHeight: '400px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(139,92,246,0.1)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <Canvas camera={{ position: [0, 0, 35], fov: 90 }}>
              <fog attach="fog" args={['#050510', 0, 80]} />
              <Cloud count={4} radius={20} />
              <TrackballControls noZoom />
            </Canvas>
          </motion.div>
        </div>

        {/* Tech cloud */}
        <motion.div 
          className="skills__cloud"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="skills__cloud-label">Also familiar with:</p>
          <div className="skills__cloud-list">
            {techCloud.map(tech => (
              <span key={tech} className="badge skills__cloud-badge">{tech}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}