import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Alex Thompson',
    role: 'CEO, HostVault',
    avatar: 'AT',
    color: '#8b5cf6',
    text: "Shivansh is a wizard with Shopify. He took our complex requirement for a custom navbar and turned it into a seamless, high-converting feature that our customers love. Truly award-winning work.",
    stars: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CTO, TechFlow',
    avatar: 'MC',
    color: '#00d4ff',
    text: "The attention to detail and performance optimization Shivansh brought to our SaaS platform was exceptional. Our load times dropped by 40% after his refactor. A brilliant engineer.",
    stars: 5,
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'E-commerce Lead',
    avatar: 'ED',
    color: '#00ff88',
    text: "Working with Shivansh was a game-changer. He understands the business side of development, which is rare. He helped us scale our Shopify store through custom automation and stunning storefront design.",
    stars: 5,
  },
  {
    id: 4,
    name: 'Sofia Gupta',
    role: 'Founder, Studio Himmat',
    avatar: 'SG',
    color: '#ff006e',
    text: "Our luxury fashion website looks absolutely stunning. Shivansh captured the essence of our brand perfectly with elegant design and liquid-smooth animations. He bridged the gap between art and tech.",
    stars: 5,
  },
  {
    id: 5,
    name: 'David Wilson',
    role: 'Product Manager',
    avatar: 'DW',
    color: '#f59e0b',
    text: "Truly ultra-premium work. The micro-interactions and smooth interactions he implemented made our portfolio stand out and won us several design awards. A professional at every level.",
    stars: 5,
  },
]

// Duplicate for infinite marquee
const allTestimonials = [...testimonials, ...testimonials]

function Stars({ count }) {
  return (
    <div className="testimonial__stars" aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} aria-hidden="true">★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <div className="testimonials__header fade-in">
          <p className="section-label">Social Proof</p>
          <h2 className="section-title">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="section-subtitle">
            What clients say about working with me.
          </p>
        </div>
      </div>

      {/* Infinite marquee — outside container so it bleeds full-width */}
      <div className="testimonials__marquee-wrap" aria-hidden="false">
        <div className="testimonials__fade-left" aria-hidden="true" />
        <div className="testimonials__fade-right" aria-hidden="true" />
        <div className="testimonials__track">
          {allTestimonials.map((t, i) => (
            <div key={i} className="testimonial-card glass-card" style={{ '--t-color': t.color }}>
              <div className="testimonial-card__top">
                <div className="testimonial-card__avatar" style={{ background: `linear-gradient(135deg, ${t.color}22, ${t.color}44)`, borderColor: `${t.color}44` }}>
                  <span style={{ color: t.color }}>{t.avatar}</span>
                </div>
                <div>
                  <p className="testimonial-card__name">{t.name}</p>
                  <p className="testimonial-card__role">{t.role}</p>
                </div>
                <Stars count={t.stars} />
              </div>
              <p className="testimonial-card__text">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
