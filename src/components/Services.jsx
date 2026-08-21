import { ShoppingBag, Atom, Palette, Cpu, Rocket, TrendingUp, Share2 } from 'lucide-react'
import './Services.css'

const services = [
  {
    icon: ShoppingBag,
    title: 'Shopify App Development',
    desc: 'Specializing in building robust, high-performance Shopify apps using the latest Remix and Node.js frameworks. I handle everything from backend logic and database management to seamless storefront injection and subscription billing.',
    features: ['Custom Admin Apps', 'Theme Extensions', 'Billing API Integration', 'GDPR Compliance'],
    accent: '#00ff88',
    delay: '0s',
  },
  {
    icon: Atom,
    title: 'Custom Web Solutions',
    desc: 'Building scalable, performance-optimized web applications with React, Next.js, and modern state management. I focus on creating liquid-smooth user interfaces that provide an exceptional experience across all devices.',
    features: ['React / Next.js', 'Redux / Context API', 'Advanced Animations', 'PWA Development'],
    accent: '#61dafb',
    delay: '0.1s',
  },
  {
    icon: Palette,
    title: 'UI/UX Design Systems',
    desc: 'Designing and implementing comprehensive design systems and high-fidelity user interfaces. I bridge the gap between creative vision and technical implementation using Figma and pixel-perfect CSS.',
    features: ['Figma to React', 'Design Systems', 'Micro-interactions', 'Responsive Layouts'],
    accent: '#ff006e',
    delay: '0.2s',
  },
  {
    icon: Cpu,
    title: 'Full Stack Engineering',
    desc: 'Developing end-to-end applications with secure Node.js backends and flexible MongoDB or SQL databases. I ensure your data is safe, your APIs are fast, and your architecture is built to scale.',
    features: ['Node.js & Express', 'MongoDB / PostgreSQL', 'Secure Auth (JWT)', 'API Documentation'],
    accent: '#8b5cf6',
    delay: '0.3s',
  },
  {
    icon: Rocket,
    title: 'SaaS Architecture',
    desc: 'Helping startups and businesses launch their SaaS products with a solid foundation. From multi-tenancy architecture to payment gateway integration (Stripe/PayPal), I build products that are ready for growth.',
    features: ['Multi-tenancy', 'Stripe Integration', 'Cloud Hosting', 'Analytics Setup'],
    accent: '#00d4ff',
    delay: '0.4s',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'Driving brand awareness and revenue growth through data-driven digital marketing strategies. I help businesses optimize their online presence and reach their target audience effectively.',
    features: ['SEO Optimization', 'Email Marketing', 'Google Ads', 'Content Strategy'],
    accent: '#fbbf24',
    delay: '0.5s',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    desc: 'Building strong communities and engaging audiences across major social platforms. From content creation to targeted ad campaigns, I help elevate your brand voice.',
    features: ['Campaign Management', 'Content Creation', 'Audience Growth', 'Social Analytics'],
    accent: '#f43f5e',
    delay: '0.6s',
  },
]

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="services__orb" aria-hidden="true" />
      <div className="container">
        <div className="services__header fade-in">
          <p className="section-label">What I Do</p>
          <h2 className="section-title">
            Services I <span className="gradient-text-pink">Offer</span>
          </h2>
          <p className="section-subtitle">
            From concept to deployment — I deliver premium digital solutions that drive real results.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s) => (
            <div
              key={s.title}
              className="service-card glass-card fade-in"
              style={{ '--svc-accent': s.accent, transitionDelay: s.delay }}
            >
              <div className="service-card__icon-wrap">
                <s.icon className="service-card__icon" size={32} strokeWidth={1.5} />
                <div className="service-card__icon-glow" />
              </div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
              <ul className="service-card__features">
                {s.features.map(f => (
                  <li key={f} className="service-card__feature">
                    <span className="service-card__feature-dot" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="service-card__border-anim" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
