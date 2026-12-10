import hostvaultShot from '../assets/projects/hostvault-live.jpg'
import woklShot from '../assets/projects/wokl-live.jpg'
import studioHimmatShot from '../assets/projects/studiohimmat-live.jpg'
import shopframeShot from '../assets/projects/shopframe-navbar.jpg'

export const SITE_META = {
  brand: 'Shivansh Web Studios',
  shortBrand: 'SWS',
  owner: 'Shivansh Pareek',
  roleSummary: 'Creative Full Stack & Shopify Developer',
  email: 'shivanshpareek3@gmail.com',
  whatsappNumber: '918619286709',
  whatsappDisplay: '+91 86192 86709',
  location: 'India · Remote Worldwide',
  github: 'https://github.com/Shivanash24',
  linkedin: 'https://linkedin.com/in/shivansh-pareek',
  availability: 'Available for freelance work',
}

export const NAV_ITEMS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const HERO_DISCIPLINES = [
  'Full Stack Developer',
  'Shopify Developer',
  'Creative Developer',
]

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Reactive architectures, design systems, and fluid motion interfaces.',
    items: [
      { name: 'React.js', tag: 'UI Architecture', detail: 'Component systems, hooks, state orchestration & interactive SPAs.' },
      { name: 'Next.js', tag: 'Full Stack SSR', detail: 'App Router, SEO-first rendering, dynamic routes & edge-ready apps.' },
      { name: 'Remix', tag: 'Shopify Embedded', detail: 'Nested routing, loader/action patterns & embedded Shopify apps.' },
      { name: 'JavaScript', tag: 'ES6+ Core', detail: 'Asynchronous workflows, DOM performance & clean modular patterns.' },
      { name: 'Tailwind CSS', tag: 'Design Tokens', detail: 'Rapid, consistent responsive utility styling & custom themes.' },
      { name: 'Polaris', tag: 'Shopify UI', detail: 'Native Shopify Admin embedded interfaces & merchant workflows.' },
      { name: 'HTML', tag: 'Semantic Web', detail: 'Accessible landmarks, structured markup & technical SEO foundations.' },
      { name: 'CSS', tag: 'Modern Layout', detail: 'Grid, subgrid, clamp() fluid typography, keyframe & 3D transforms.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'Scalable APIs, data modeling, authentication, and server logic.',
    items: [
      { name: 'Node.js', tag: 'Runtime', detail: 'Event-driven APIs, webhook handlers & server-side integrations.' },
      { name: 'Express.js', tag: 'REST APIs', detail: 'Middleware pipelines, routing, validation & secure endpoints.' },
      { name: 'MongoDB', tag: 'NoSQL Database', detail: 'Document schemas, aggregations & flexible cloud data stores.' },
      { name: 'Mongoose', tag: 'ODM', detail: 'Schema validation, middleware hooks & structured data queries.' },
      { name: 'Prisma', tag: 'Type-Safe ORM', detail: 'Relational data modeling, migrations & clean database access.' },
    ],
  },
  {
    id: 'shopify',
    label: 'Shopify',
    summary: 'End-to-end e-commerce ecosystems from custom themes to embedded SaaS apps.',
    items: [
      { name: 'Shopify Liquid', tag: 'Templating', detail: 'Dynamic storefront sections, metafields, cart logic & custom blocks.' },
      { name: 'Shopify CLI', tag: 'Dev Workflow', detail: 'Local theme/app tunneling, extensions & deployment pipelines.' },
      { name: 'Shopify Theme Development', tag: 'Custom Storefronts', detail: 'Bespoke luxury brand themes built for conversion & speed.' },
      { name: 'Shopify App Development', tag: 'Embedded SaaS', detail: 'Admin API, Billing API, Theme App Extensions & GDPR webhooks.' },
      { name: 'Dawn Theme', tag: 'OS 2.0 Base', detail: 'Extending Shopify reference architecture with modular performance.' },
      { name: 'Theme 2.0', tag: 'Sections Everywhere', detail: 'JSON templates, app blocks & merchant-friendly customizer controls.' },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    summary: 'Visual hierarchy, interface prototyping, and brand asset craft.',
    items: [
      { name: 'Figma', tag: 'UI/UX & Systems', detail: 'Wireframes, interactive prototypes, component tokens & handoff.' },
      { name: 'Adobe Illustrator', tag: 'Vector & Brand', detail: 'Logos, custom iconography, geometric brand marks & vector assets.' },
      { name: 'Photoshop', tag: 'Visual Polish', detail: 'Product retouching, campaign mockups & editorial imagery.' },
      { name: 'Canva', tag: 'Rapid Creative', detail: 'Social media creatives, brand kits & marketing collateral.' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Motion',
    summary: 'Build tooling, version control, 3D graphics, and creative coding.',
    items: [
      { name: 'Vite', tag: 'Build Tooling', detail: 'Instant HMR, optimized Rollup bundles & code splitting.' },
      { name: 'Three.js / R3F', tag: '3D WebGL', detail: 'Interactive 3D focal objects, lighting, particles & camera rigs.' },
      { name: 'GSAP & Framer Motion', tag: 'Choreography', detail: 'ScrollTrigger timelines, staggered reveals & spring physics.' },
      { name: 'Git & GitHub', tag: 'Version Control', detail: 'Branch workflows, code reviews & production release tracking.' },
    ],
  },
]

export const SERVICES_LIST = [
  {
    id: 'website-development',
    num: '01',
    title: 'Website Development',
    desc: 'Fast, responsive, SEO-engineered websites designed with strong visual hierarchy and smooth motion to make your brand unforgettable.',
    highlights: ['Responsive Front-End', 'Motion & Interactions', 'Technical SEO'],
  },
  {
    id: 'full-stack-development',
    num: '02',
    title: 'Full Stack Web Development',
    desc: 'End-to-end web applications powered by React, Next.js, Node.js, Express, MongoDB, and Prisma — built to scale cleanly.',
    highlights: ['React & Next.js', 'REST APIs & Auth', 'MongoDB & Prisma'],
  },
  {
    id: 'shopify-store-development',
    num: '03',
    title: 'Shopify Store Development',
    desc: 'Complete Shopify store launches tailored for modern D2C and luxury brands with optimized product architecture and checkout flows.',
    highlights: ['Store Setup & Launch', 'Metafields & Filtering', 'Conversion UX'],
  },
  {
    id: 'shopify-custom-theme',
    num: '04',
    title: 'Shopify Custom Theme Development',
    desc: 'Bespoke Theme 2.0 and Dawn-based storefronts written in clean Liquid, CSS, and modular JS without bloated third-party apps.',
    highlights: ['Online Store 2.0', 'Custom Liquid Sections', 'Speed Optimization'],
  },
  {
    id: 'shopify-app-development',
    num: '05',
    title: 'Shopify App Development',
    desc: 'Production-ready embedded Shopify apps built with Remix, Polaris, Shopify CLI, Billing API, and Theme App Extensions.',
    highlights: ['Remix & Polaris', 'Theme App Extensions', 'Billing & Webhooks'],
  },
  {
    id: 'ui-ux-design',
    num: '06',
    title: 'UI/UX Design',
    desc: 'Editorial interfaces, wireframes, and cohesive design systems crafted in Figma — bridging aesthetic taste with engineering precision.',
    highlights: ['Figma Prototypes', 'Design Systems', 'User Flows'],
  },
  {
    id: 'ecommerce-development',
    num: '07',
    title: 'E-commerce Development',
    desc: 'High-converting online stores engineered for product storytelling, seamless cart experiences, and reliable order management.',
    highlights: ['Catalog Architecture', 'Cart & Checkout UX', 'Payment Integration'],
  },
  {
    id: 'landing-page-development',
    num: '08',
    title: 'Landing Page Development',
    desc: 'Focused, narrative-driven launch pages for SaaS products, studios, and campaigns built to capture attention and convert.',
    highlights: ['Hero Storytelling', 'Interactive Previews', 'High Conversion'],
  },
  {
    id: 'website-redesign-optimization',
    num: '09',
    title: 'Website Redesign and Optimization',
    desc: 'Transforming outdated sites into modern, accessible, high-Lighthouse-score digital experiences with cleaner code and stronger brand presence.',
    highlights: ['UI Modernization', 'Core Web Vitals', 'Asset Optimization'],
  },
]

export const FEATURED_PROJECTS = [
  {
    id: 'hostvault',
    num: '01',
    title: 'HostVault',
    category: 'Web Platform · Next.js',
    subtitle: 'Hosting & Software Deals Platform · hostvault.online',
    description:
      'A high-contrast dark-mode discovery platform curating verified coupon codes and software deals across web hosting providers and creative tools. Built with structured category navigation, instant brand search, and conversion-focused deal cards.',
    role: 'Design & Full Stack Build',
    status: 'Live',
    liveUrl: 'https://hostvault.online',
    image: hostvaultShot,
    tech: ['Next.js', 'React', 'Tailwind CSS', 'SEO Architecture'],
    highlights: [
      'Clean search-first hero with quick brand chips and category filtering',
      'Structured coupon cards with clear discount badges and brand pages',
      'SEO-friendly Next.js routing, canonical tags, and fast dark-mode UI',
    ],
  },
  {
    id: 'wokl-music-studio',
    num: '02',
    title: 'Wokl Music Studio',
    category: 'Creative Studio Website · React',
    subtitle: 'Recording & Content Studio · wokl-studios.vercel.app',
    description:
      'An atmospheric digital flagship for Wokl Music Studio — crafted around dark studio photography, bold Outfit/Inter typography, equipment and gallery showcases, and direct WhatsApp session booking.',
    role: 'UI/UX Design & Frontend Development',
    status: 'Live',
    liveUrl: 'https://wokl-studios.vercel.app',
    image: woklShot,
    tech: ['React.js', 'Vite', 'CSS3', 'Responsive UI'],
    highlights: [
      'Full-bleed studio hero with crisp visual hierarchy and booking CTAs',
      'Dedicated sections for services, studio gear, gallery, and reviews',
      'Direct WhatsApp session booking integration for seamless client inquiries',
    ],
  },
  {
    id: 'studio-himmat',
    num: '03',
    title: 'Studio Himmat',
    category: 'Luxury Fashion · Shopify',
    subtitle: 'Luxury Bespoke Menswear & Womenswear · studiohimmat.com',
    description:
      'An editorial luxury e-commerce storefront for Jaipur-based fashion house Studio Himmat. Engineered for visual storytelling across bespoke Bandhgalas, Sherwani sets, celebrity lookbooks, and appointment bookings.',
    role: 'Frontend & Shopify Storefront Development',
    status: 'Live',
    liveUrl: 'https://studiohimmat.com',
    image: studioHimmatShot,
    tech: ['Shopify', 'Shopify Liquid', 'JavaScript', 'Custom Styling'],
    highlights: [
      'Editorial lookbook grids showcasing bespoke ethnic & luxury collections',
      'Multi-category collection navigation for Men, Women, and Accessories',
      'Integrated appointment booking, awards, and media showcase pages',
    ],
  },
  {
    id: 'shopframe',
    num: '04',
    title: 'ShopFrame — Navbar Builder Pro',
    category: 'Shopify Embedded App · SaaS',
    subtitle: 'Visual Navigation Builder for Shopify Merchants',
    description:
      'A custom Shopify embedded application enabling merchants to design, style, and publish conversion-focused storefront navigation bars with live configuration previews, typography controls, and Theme App Extension injection.',
    role: 'Shopify App Developer',
    status: 'Shopify App',
    liveUrl: null,
    image: shopframeShot,
    tech: ['Remix', 'Shopify Polaris', 'Node.js', 'Shopify CLI', 'Theme 2.0'],
    highlights: [
      'Real-time visual customizer with colors, typography, icons & mobile breakpoints',
      'Non-destructive storefront rendering via Shopify Theme App Extensions',
      'Built with Remix, Polaris components, and Shopify Billing API patterns',
    ],
  },
]

export const ADDITIONAL_PROJECTS = [
  {
    id: 'leheriya-exports',
    num: '05',
    title: 'Leheriya Exports',
    category: 'E-Commerce & Textile Brand',
    subtitle: 'Handcrafted Textile & Export Storefront',
    description:
      'E-commerce storefront design and development tailored for presenting traditional textile collections, product catalogs, and buyer inquiry workflows cleanly across desktop and mobile.',
    role: 'Web & E-Commerce Developer',
    status: 'Client Project',
    liveUrl: null,
    tech: ['Shopify', 'Liquid', 'Responsive UI', 'E-Commerce UX'],
    highlights: [
      'Structured product catalog presentation tailored for textile collections',
      'Clean mobile-first browsing and inquiry experience',
      'Brand-aligned visual styling and streamlined navigation',
    ],
  },
  {
    id: 'react-ems',
    num: '06',
    title: 'React Employee Management System',
    category: 'Web Application · React',
    subtitle: 'Role-Based Task & Workforce Dashboard',
    description:
      'An interactive React management dashboard designed to organize employee profiles, task assignments, status tracking (active, completed, pending), and admin workflows in a clean dark interface.',
    role: 'Frontend / Full Stack Developer',
    status: 'Web App',
    liveUrl: null,
    tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'State Management'],
    highlights: [
      'Separate admin and employee task views with live status updates',
      'Clean component architecture for creating, assigning, and filtering tasks',
      'Responsive dashboard layout built with modern React hooks',
    ],
  },
]

export const EXPERIENCE_TIMELINE = [
  {
    id: 'exp-fullstack',
    role: 'Full Stack Web Developer',
    company: 'Freelance · Shivansh Web Studios',
    period: '2023 — Present',
    type: 'Freelance & Studio',
    description:
      'Designing and engineering custom websites, SaaS platforms, and full-stack web applications for brands and founders. Focused on React, Next.js, Node.js, MongoDB, Prisma, and motion-rich frontend experiences.',
    highlights: [
      'Full Stack Web Development across React, Next.js, Node.js, Express, MongoDB & Prisma',
      'Delivered live client & product platforms including HostVault and Wokl Music Studio',
      'UI/UX prototyping in Figma paired with clean responsive frontend execution',
    ],
  },
  {
    id: 'exp-shopify',
    role: 'Shopify App & Theme Developer',
    company: 'Shopify Partner Ecosystem',
    period: '2022 — Present',
    type: 'E-Commerce & Apps',
    description:
      'Building custom Shopify storefronts, Theme 2.0 customizations, and embedded Shopify apps using Remix, Polaris, Shopify Liquid, and Shopify CLI.',
    highlights: [
      'Built ShopFrame (Navbar Builder Pro) using Remix, Polaris & Theme App Extensions',
      'Custom Liquid development, Dawn Theme & Online Store 2.0 architecture',
      'Shopify Billing API, Admin API integrations, and storefront speed optimization',
    ],
  },
  {
    id: 'exp-himmat',
    role: 'Frontend & E-Commerce Developer',
    company: 'Studio Himmat',
    period: '2022 — 2023',
    type: 'Contract',
    description:
      'Contributed to the digital storefront for luxury fashion label Studio Himmat, translating editorial brand aesthetics into a fast, responsive shopping and lookbook experience.',
    highlights: [
      'Crafted luxury brand UI aligned with bespoke menswear & womenswear collections',
      'Structured multi-collection storefront navigation and visual storytelling',
      'Optimized front-end assets and layout responsiveness across devices',
    ],
  },
  {
    id: 'exp-foundation',
    role: 'BCA Graduate · UI/UX, Graphic Design & Java Development',
    company: 'Bachelor of Computer Applications (2024)',
    period: '2021 — 2024',
    type: 'Education & Foundations',
    description:
      'Completed Bachelor of Computer Applications (BCA, Class of 2024), building a strong computer science foundation in Java development, object-oriented programming, and databases alongside hands-on UI/UX and graphic design.',
    highlights: [
      'Core programming & software engineering foundations in Java, data structures & SQL',
      'UI/UX design, brand identity, and visual asset creation with Figma, Illustrator & Photoshop',
      'Bridged creative design sensibility with full-stack web engineering',
    ],
  },
]

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    subtitle: 'Context & Clarity',
    desc: 'Understanding the business model, audience, technical constraints, and conversion goals before touching a line of code.',
  },
  {
    num: '02',
    title: 'Strategize',
    subtitle: 'Architecture & Flow',
    desc: 'Planning information architecture, tech stack selection, Shopify or database schemas, and user journeys built for clarity.',
  },
  {
    num: '03',
    title: 'Design',
    subtitle: 'Editorial Visual Craft',
    desc: 'Designing crisp interfaces, typographic hierarchy, interactive states, and motion direction in Figma.',
  },
  {
    num: '04',
    title: 'Develop',
    subtitle: 'Clean Engineering',
    desc: 'Building responsive, accessible, scalable frontend and backend systems with deliberate animations and 3D depth.',
  },
  {
    num: '05',
    title: 'Launch',
    subtitle: 'QA & Performance',
    desc: 'Rigorous cross-device testing, SEO verification, asset optimization, and smooth production deployment.',
  },
]
