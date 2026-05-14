import './Footer.css'
import logo from '../assets/logo.png'

const socials = [
  { label: 'GitHub',   href: 'https://github.com/Shivanash24',
    icon: <path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>, fill: true },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/shivansh-pareek',
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>, fill: true },
  { label: 'Email',    href: 'mailto:shivanshpareek3@gmail.com',
    icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, fill: false },
  { label: 'WhatsApp', href: 'https://wa.me/918619286709',
    icon: <><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.792.474 3.555 1.372 5.1L2 22l4.938-1.355A10.005 10.005 0 0 0 12.004 22C17.53 22 22 17.528 22 12.004S17.53 2 12.004 2zm0 18.191a8.18 8.18 0 0 1-4.16-1.132l-.299-.178-3.089.849.841-3.062-.194-.311A8.19 8.19 0 0 1 3.813 12.004c0-4.52 3.675-8.194 8.191-8.194 4.517 0 8.191 3.674 8.191 8.194 0 4.517-3.674 8.191-8.191 8.191z"/></>, fill: true },
]

const footerLinks = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__container">
        {/* Top row */}
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#hero" className="footer__logo">
              <img src={logo} alt="SP Logo" className="footer__logo-img" />
              <span className="footer__logo-text">Shivansh<span>.</span></span>
            </a>
            <p className="footer__tagline">
              Crafting digital experiences that inspire, engage, and convert.
            </p>
            <div className="footer__socials">
              {socials.map(({ label, href, icon, fill }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="footer__social" aria-label={label}>
                  <svg width="18" height="18" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <p className="footer__nav-title">Navigation</p>
            {footerLinks.map(l => (
              <a key={l.label} href={l.href} className="footer__nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Contact info */}
          <div className="footer__contact">
            <p className="footer__nav-title">Contact</p>
            <a href="mailto:shivanshpareek3@gmail.com" className="footer__contact-item">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              shivanshpareek3@gmail.com
            </a>
            <a href="https://wa.me/918619286709" target="_blank" rel="noopener noreferrer" className="footer__contact-item">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.792.474 3.555 1.372 5.1L2 22l4.938-1.355A10.005 10.005 0 0 0 12.004 22C17.53 22 22 17.528 22 12.004S17.53 2 12.004 2zm0 18.191a8.18 8.18 0 0 1-4.16-1.132l-.299-.178-3.089.849.841-3.062-.194-.311A8.19 8.19 0 0 1 3.813 12.004c0-4.52 3.675-8.194 8.191-8.194 4.517 0 8.191 3.674 8.191 8.194 0 4.517-3.674 8.191-8.191 8.191z"/></svg>
              +91 86192 86709
            </a>
            <div className="footer__availability">
              <span className="footer__avail-dot" />
              Available for freelance
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Shivansh Pareek. All rights reserved.
          </p>
          <p className="footer__built">
            Built with <span className="footer__heart">♥</span> React + Creativity ✦
          </p>
        </div>
      </div>
    </footer>
  )
}
