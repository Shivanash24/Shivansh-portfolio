import { useEffect, useRef, useState } from 'react'
import { Box, CheckCircle, Star, GitPullRequest, Calendar, PieChart } from 'lucide-react'
import './GitHubStats.css'

const statItems = [
  { label: 'Public Repos',      value: 32,  suffix: '+', icon: Box, color: '#8b5cf6' },
  { label: 'Total Commits',     value: 1450, suffix: '+', icon: CheckCircle, color: '#00d4ff' },
  { label: 'Stars Earned',      value: 85,  suffix: '',  icon: Star, color: '#fbbf24' },
  { label: 'PR\'s Merged',      value: 210, suffix: '+', icon: GitPullRequest, color: '#00ff88' },
]

const techUsage = [
  { name: 'JavaScript', pct: 45, color: '#f7df1e' },
  { name: 'React / Remix', pct: 30, color: '#61dafb' },
  { name: 'CSS / SCSS', pct: 15, color: '#8b5cf6' },
  { name: 'Node.js', pct: 8, color: '#68a063' },
  { name: 'Other', pct: 2, color: '#94a3b8' },
]

const terminalLines = [
  { type: 'prompt', text: '> git clone portfolio' },
  { type: 'output', text: 'Cloning into \'shivansh-portfolio\'...' },
  { type: 'output', text: 'remote: Counting objects: 2,847 done.' },
  { type: 'prompt', text: '> npm install' },
  { type: 'output', text: 'added 1,248 packages in 3.4s' },
  { type: 'prompt', text: '> npm run dev' },
  { type: 'success', text: '✓ Portfolio launched at http://localhost:5173' },
  { type: 'success', text: '✓ Ready in 312ms' },
]

function Counter({ value, suffix, started }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1600, 1)
      setCount(Math.floor(p * value))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, value])
  return <>{count}{suffix}</>
}

// Generate a fake heatmap grid
function generateHeatmap() {
  const weeks = 26, days = 7
  return Array.from({ length: weeks }, () =>
    Array.from({ length: days }, () => Math.random())
  )
}

export default function GitHubStats() {
  const sectionRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [typedLines, setTypedLines] = useState([])
  const heatmap = useRef(generateHeatmap())

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); obs.disconnect() }
    }, { threshold: 0.2 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  // Terminal typing effect
  useEffect(() => {
    if (!started) return
    let i = 0
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        setTypedLines(prev => [...prev, terminalLines[i]])
        i++
      } else clearInterval(interval)
    }, 450)
    return () => clearInterval(interval)
  }, [started])

  const getIntensity = (v) => {
    if (v < 0.2) return 0
    if (v < 0.4) return 1
    if (v < 0.65) return 2
    if (v < 0.85) return 3
    return 4
  }

  return (
    <section className="section github-section" id="github" ref={sectionRef}>
      <div className="github__orb" aria-hidden="true" />
      <div className="container">
        <div className="github__header fade-in">
          <p className="section-label">GitHub</p>
          <h2 className="section-title">
            Coding <span className="gradient-text">Stats</span>
          </h2>
          <p className="section-subtitle">
            A snapshot of my GitHub activity and most-used technologies.
          </p>
        </div>

        {/* Stat counters */}
        <div className="github__stats fade-in">
          {statItems.map((s, i) => (
            <div key={s.label} className="github__stat-card glass-card" style={{ '--gh-color': s.color, transitionDelay: `${i * 0.1}s` }}>
              <s.icon className="github__stat-icon" size={24} />
              <div className="github__stat-num">
                <Counter value={s.value} suffix={s.suffix} started={started} />
              </div>
              <div className="github__stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="github__grid">
          {/* Contribution heatmap */}
          <div className="github__heatmap-wrap glass-card fade-in">
            <h3 className="github__card-title">
              <Calendar size={18} /> Contribution Activity
            </h3>
            <div className="github__heatmap">
              {heatmap.current.map((week, wi) => (
                <div key={wi} className="github__heatmap-week">
                  {week.map((day, di) => (
                    <div
                      key={di}
                      className={`github__heatmap-cell github__heatmap-cell--${getIntensity(day)}`}
                      title={`${Math.round(day * 10)} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="github__heatmap-legend">
              <span>Less</span>
              {[0,1,2,3,4].map(i => <div key={i} className={`github__heatmap-cell github__heatmap-cell--${i}`} />)}
              <span>More</span>
            </div>
          </div>

          {/* Terminal + Tech usage */}
          <div className="github__right fade-in fade-in-delay-2">
            {/* Terminal */}
            <div className="terminal github__terminal">
              <div className="terminal__bar">
                <div className="terminal__dot terminal__dot--red" />
                <div className="terminal__dot terminal__dot--yellow" />
                <div className="terminal__dot terminal__dot--green" />
                <span className="terminal__title">~/shivansh-portfolio</span>
              </div>
              {typedLines.map((line, i) => (
                <div key={i} className="terminal__line">
                  {line?.type === 'prompt'  && <><span className="terminal__prompt">❯ </span><span className="terminal__cmd">{line.text.replace('> ','')}</span></>}
                  {line?.type === 'output'  && <span style={{ color: 'var(--text-muted)' }}>{line.text}</span>}
                  {line?.type === 'success' && <span className="terminal__success">{line.text}</span>}
                </div>
              ))}
              {typedLines.length < terminalLines.length && (
                <div className="terminal__line">
                  <span className="terminal__prompt">❯ </span>
                  <span className="terminal__cursor" />
                </div>
              )}
            </div>

            {/* Tech usage */}
            <div className="github__tech-wrap glass-card">
              <h3 className="github__card-title"><PieChart size={18} /> Language Usage</h3>
              <div className="github__tech-list">
                {techUsage.map(t => (
                  <div key={t.name} className="github__tech-item">
                    <div className="github__tech-row">
                      <span className="github__tech-name">{t.name}</span>
                      <span className="github__tech-pct" style={{ color: t.color }}>{t.pct}%</span>
                    </div>
                    <div className="github__tech-track">
                      <div
                        className="github__tech-fill"
                        style={{ width: started ? t.pct + '%' : '0%', background: t.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
