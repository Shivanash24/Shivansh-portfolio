import hostvaultShot from '../assets/projects/hostvault-live.jpg'
import woklShot from '../assets/projects/wokl-live.jpg'
import studioHimmatShot from '../assets/projects/studiohimmat-live.jpg'
import shopframeShot from '../assets/projects/shopframe-navbar.jpg'

export const SITE_META = {
  brand: 'Shivansh Web Studios',
  owner: 'Shivansh Pareek',
  tagline: 'Beyond The Screen — Enter My Creative World',
  roleSummary: 'Creative Full Stack & Shopify Developer',
  email: 'shivanshpareek3@gmail.com',
  whatsappNumber: '918619286709',
  whatsappDisplay: '+91 86192 86709',
  location: 'India · Remote Worldwide',
  github: 'https://github.com/Shivanash24',
  linkedin: 'https://linkedin.com/in/shivansh-pareek',
  availability: 'Available for select projects',
}

export const DOORS = [
  {
    id: 'about',
    num: '01',
    roman: 'I',
    doorLabel: 'DOOR 01 — ABOUT ME',
    title: 'About Me',
    subtitle: 'Background, Craft & Stack',
    tease: 'The mind behind the architecture — BCA graduate, engineer & designer.',
    motif: 'fluted',
  },
  {
    id: 'work',
    num: '02',
    roman: 'II',
    doorLabel: 'DOOR 02 — MY WORK',
    title: 'My Work',
    subtitle: 'Selected Builds & Case Studies',
    tease: 'Production web apps, Shopify stores, and custom merchant platforms.',
    motif: 'coffered',
  },
  {
    id: 'services',
    num: '03',
    roman: 'III',
    doorLabel: 'DOOR 03 — SERVICES',
    title: 'Services',
    subtitle: 'Capabilities & Process',
    tease: 'End-to-end engineering, Shopify ecosystems & refined product UI/UX.',
    motif: 'monolith',
  },
  {
    id: 'contact',
    num: '04',
    roman: 'IV',
    doorLabel: 'DOOR 04 — CONTACT',
    title: 'Contact',
    subtitle: 'Start a Conversation',
    tease: 'Discuss a build, collaboration, or bespoke digital experience.',
    motif: 'portal',
  },
]

export const ABOUT_FACTS = [
  { label: 'Education', value: 'BCA Graduate (2024)' },
  { label: 'Engineering', value: 'Full Stack & React Developer' },
  { label: 'Commerce', value: 'Shopify Theme & App Developer' },
  { label: 'Visual Craft', value: 'UI/UX & Graphic Design' },
]

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Expressive, responsive interfaces engineered with modern React ecosystems.',
    items: [
      { name: 'HTML', tag: 'Semantic Core', detail: 'Accessible structure, clean landmarks, and SEO-first markup.' },
      { name: 'CSS', tag: 'Layout & 3D', detail: 'Grid, fluid typography, CSS 3D perspective & custom motion.' },
      { name: 'JavaScript', tag: 'ES6+ Logic', detail: 'Modular interactive architectures and asynchronous workflows.' },
      { name: 'React', tag: 'UI Engineering', detail: 'Component systems, custom hooks, and dynamic web applications.' },
      { name: 'Next.js', tag: 'Full Stack SSR', detail: 'App Router, server rendering, SEO routing, and production performance.' },
      { name: 'Remix', tag: 'Shopify Embedded', detail: 'Loaders, actions, and fast embedded Shopify admin applications.' },
      { name: 'Tailwind CSS', tag: 'Design Tokens', detail: 'Consistent responsive utility systems and clean UI polish.' },
      { name: 'Polaris', tag: 'Shopify UI', detail: 'Native Shopify admin interfaces built for merchant clarity.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'Reliable server architectures, APIs, and structured data persistence.',
    items: [
      { name: 'Node.js', tag: 'Runtime', detail: 'Scalable APIs, webhooks, and custom backend services.' },
      { name: 'Express', tag: 'REST APIs', detail: 'Clean middleware pipelines, routing, and auth validation.' },
      { name: 'MongoDB', tag: 'NoSQL Data', detail: 'Flexible cloud document modeling and query optimization.' },
      { name: 'Mongoose', tag: 'Schema ODM', detail: 'Structured data validation, hooks, and relational modeling.' },
      { name: 'Prisma', tag: 'Type-Safe ORM', detail: 'Clean database migrations, schema design, and query safety.' },
    ],
  },
  {
    id: 'shopify',
    label: 'Shopify',
    summary: 'Bespoke storefronts, Theme 2.0 systems, and embedded merchant apps.',
    items: [
      { name: 'Liquid', tag: 'Templating', detail: 'Custom sections, metafields, dynamic filtering, and cart logic.' },
      { name: 'Shopify CLI', tag: 'Tooling', detail: 'Local theme/app tunneling, extension builds, and deployments.' },
      { name: 'Shopify Theme Development', tag: 'Bespoke Storefronts', detail: 'Luxury editorial storefronts crafted without bloated apps.' },
      { name: 'Shopify App Development', tag: 'Embedded SaaS', detail: 'Admin APIs, Billing API, Theme App Extensions & GDPR hooks.' },
      { name: 'Dawn Theme', tag: 'OS 2.0 Base', detail: 'Modular extensions atop Shopify’s high-speed reference theme.' },
      { name: 'Theme 2.0', tag: 'Architecture', detail: 'JSON templates, app blocks, and merchant-ready customizer schemas.' },
    ],
  },
  {
    id: 'design',
    label: 'Design',
    summary: 'Editorial typography, product flows, and brand asset creation.',
    items: [
      { name: 'Figma', tag: 'UI/UX Systems', detail: 'Interactive prototypes, wireframes, and cohesive design tokens.' },
      { name: 'Canva', tag: 'Brand Collateral', detail: 'Rapid campaign assets, pitch visuals, and social creative.' },
      { name: 'Illustrator', tag: 'Vector Craft', detail: 'Monograms, custom icons, vector systems, and brand marks.' },
      { name: 'Photoshop', tag: 'Visual Direction', detail: 'Editorial retouching, mockups, and atmospheric imagery.' },
    ],
  },
]

export const EXPERIENCE_TIMELINE = [
  {
    id: 'exp-studio',
    role: 'Full Stack Web Developer',
    company: 'Freelance · Shivansh Web Studios',
    period: '2023 — Present',
    type: 'Full-Time Freelance',
    description:
      'Architecting custom websites, web platforms, and full-stack applications for studios and brands — combining React, Next.js, Node.js, MongoDB, and Prisma with editorial motion.',
    highlights: [
      'Delivered live web platforms including HostVault and Wokl Music Studio',
      'Full-stack engineering across React, Next.js, Node.js, Express, MongoDB & Prisma',
      'UI/UX prototyping in Figma translated into responsive, high-speed frontends',
    ],
  },
  {
    id: 'exp-shopify',
    role: 'Shopify App & Theme Developer',
    company: 'Shopify Partner',
    period: '2022 — Present',
    type: 'Partner & App Builder',
    description:
      'Building custom Shopify Theme 2.0 storefronts and embedded Shopify applications using Remix, Polaris, Liquid, and Shopify CLI.',
    highlights: [
      'Built ShopFrame (Navbar Builder Pro) with Remix, Polaris & Theme App Extensions',
      'Custom Liquid section engineering and Dawn Theme 2.0 customizations',
      'Shopify Admin API, Billing API workflows, and storefront speed optimization',
    ],
  },
  {
    id: 'exp-himmat',
    role: 'Frontend & E-Commerce Developer',
    company: 'Studio Himmat',
    period: '2022 — 2023',
    type: 'Contract',
    description:
      'Developed the digital storefront experience for luxury Jaipur fashion house Studio Himmat, aligning editorial luxury aesthetics with responsive Shopify commerce.',
    highlights: [
      'Crafted luxury lookbook and collection browsing flows for bespoke attire',
      'Structured navigation across Men, Women, Accessories & Appointment pages',
      'Improved front-end visual polish and cross-device layout stability',
    ],
  },
  {
    id: 'exp-bca',
    role: 'BCA Graduate · UI/UX, Graphic Design & Java Foundations',
    company: 'Bachelor of Computer Applications',
    period: '2021 — 2024',
    type: 'Education & Creative Craft',
    description:
      'Graduated in 2024 with a Bachelor of Computer Applications (BCA), establishing core computer science foundations in Java, OOP, and databases alongside UI/UX and graphic design.',
    highlights: [
      'Software engineering foundations in Java development, data structures & SQL',
      'UI/UX design and graphic design work in Figma, Illustrator, Photoshop & Canva',
      'Unified visual storytelling with practical full-stack web architecture',
    ],
  },
]

export const SERVICES_LIST = [
  {
    id: 'website-development',
    num: '01',
    title: 'Website Development',
    desc: 'Editorial, fast-loading websites tailored to elevate brand identity with deliberate motion and responsive clarity.',
    highlights: ['Responsive Build', 'Cinematic Motion', 'Technical SEO'],
  },
  {
    id: 'full-stack-development',
    num: '02',
    title: 'Full Stack Web Development',
    desc: 'End-to-end applications built with React, Next.js, Node.js, Express, MongoDB, Mongoose, and Prisma.',
    highlights: ['React & Next.js', 'REST APIs', 'MongoDB & Prisma'],
  },
  {
    id: 'shopify-store-development',
    num: '03',
    title: 'Shopify Store Development',
    desc: 'Complete D2C and luxury Shopify store launches structured for storytelling, catalog discovery, and conversion.',
    highlights: ['Store Architecture', 'Collection UX', 'Checkout Flow'],
  },
  {
    id: 'shopify-custom-theme',
    num: '04',
    title: 'Shopify Custom Theme Development',
    desc: 'Bespoke Theme 2.0 and Dawn-based storefronts built in clean Liquid and modular JavaScript.',
    highlights: ['Theme 2.0', 'Custom Liquid', 'Performance First'],
  },
  {
    id: 'shopify-app-development',
    num: '05',
    title: 'Shopify App Development',
    desc: 'Embedded Shopify apps built with Remix, Polaris, Shopify CLI, Theme App Extensions, and Billing API.',
    highlights: ['Remix & Polaris', 'App Extensions', 'Billing Integration'],
  },
  {
    id: 'ui-ux-design',
    num: '06',
    title: 'UI/UX Design',
    desc: 'Thoughtful interface systems, user flows, and interactive prototypes crafted in Figma before production.',
    highlights: ['Figma Systems', 'Wireframing', 'Visual Hierarchy'],
  },
  {
    id: 'ecommerce-development',
    num: '07',
    title: 'E-Commerce Development',
    desc: 'High-trust online retail experiences engineered for product showcase clarity and effortless mobile purchasing.',
    highlights: ['Catalog Design', 'Cart Experience', 'Mobile Commerce'],
  },
  {
    id: 'landing-page-development',
    num: '08',
    title: 'Landing Page Development',
    desc: 'Narrative-driven product and campaign launch pages engineered to stand apart and drive measurable action.',
    highlights: ['Storytelling UI', 'Interactive Previews', 'Fast Load'],
  },
  {
    id: 'website-redesign-optimization',
    num: '09',
    title: 'Website Redesign & Optimization',
    desc: 'Reimagining legacy websites into refined, accessible, high-performing digital experiences.',
    highlights: ['Visual Overhaul', 'Core Web Vitals', 'Clean Refactor'],
  },
]

export const PROCESS_STEPS = [
  { num: '01', title: 'Discover', desc: 'Clarifying brand voice, user needs, and business objectives.' },
  { num: '02', title: 'Strategize', desc: 'Structuring architecture, user flows, and technology stack.' },
  { num: '03', title: 'Design', desc: 'Crafting editorial typography, layout rhythm, and interactive states.' },
  { num: '04', title: 'Develop', desc: 'Engineering clean, responsive code and subtle 3D motion.' },
  { num: '05', title: 'Launch', desc: 'Testing, optimizing performance, and deploying smoothly.' },
]

export const FEATURED_PROJECTS = [
  {
    id: 'hostvault',
    num: '01',
    title: 'HostVault',
    category: 'Web Platform · Next.js',
    subtitle: 'Hosting & Software Deals Platform · hostvault.online',
    description:
      'A sleek dark-mode discovery platform curating verified coupon codes and deals across major web hosting providers and creative software tools — engineered with search-first UX, category navigation, and clean SEO architecture.',
    role: 'Design & Full Stack Build',
    status: 'Live',
    liveUrl: 'https://hostvault.online',
    image: hostvaultShot,
    tech: ['Next.js', 'React', 'Tailwind CSS', 'SEO Architecture'],
    highlights: [
      'Search-first discovery hero with instant brand chips and deal filtering',
      'Structured verified coupon cards and dedicated partner brand pages',
      'Fast Next.js rendering with canonical metadata and dark-mode polish',
    ],
  },
  {
    id: 'wokl-studios',
    num: '02',
    title: 'Wokl Music Studio',
    category: 'Creative Studio · React',
    subtitle: 'Wokl Studios — Recording & Production · wokl-studios.vercel.app',
    description:
      'An atmospheric digital flagship for Wokl Music Studio — built around rich studio photography, expressive typography, curated equipment and gallery showcases, and direct WhatsApp session booking.',
    role: 'UI/UX Design & Frontend Development',
    status: 'Live',
    liveUrl: 'https://wokl-studios.vercel.app',
    image: woklShot,
    tech: ['React', 'Vite', 'CSS3', 'Responsive UI'],
    highlights: [
      'Full-bleed studio hero paired with high-contrast booking CTAs',
      'Curated sections for studio services, equipment, gallery, and reviews',
      'Direct WhatsApp booking flow tailored for musicians and creators',
    ],
  },
  {
    id: 'studio-himmat',
    num: '03',
    title: 'Studio Himmat',
    category: 'Luxury Fashion · Shopify',
    subtitle: 'Bespoke Menswear & Womenswear · studiohimmat.com',
    description:
      'An editorial luxury Shopify storefront for Jaipur fashion house Studio Himmat — presenting bespoke Bandhgalas, Sherwani sets, celebrity lookbooks, media features, and private appointment bookings.',
    role: 'Frontend & Shopify Storefront Development',
    status: 'Live',
    liveUrl: 'https://studiohimmat.com',
    image: studioHimmatShot,
    tech: ['Shopify', 'Liquid', 'JavaScript', 'Theme Customization'],
    highlights: [
      'Editorial lookbook grids showcasing bespoke ethnic & luxury attire',
      'Structured collections across Men, Women, and Accessories',
      'Integrated private appointment booking, awards, and media showcase',
    ],
  },
  {
    id: 'shopframe',
    num: '04',
    title: 'ShopFrame — Navbar Builder Pro',
    category: 'Shopify Embedded App · SaaS',
    subtitle: 'Visual Navigation Builder for Shopify Merchants',
    description:
      'An embedded Shopify application built for merchants to design, customize, and publish conversion-focused storefront navigation bars with live visual previews, typography controls, and Theme App Extension injection.',
    role: 'Shopify App Developer',
    status: 'Shopify App',
    liveUrl: null,
    image: shopframeShot,
    tech: ['Remix', 'Polaris', 'Node.js', 'Shopify CLI', 'Theme 2.0'],
    highlights: [
      'Live customizer for colors, typography, icons, and responsive breakpoints',
      'Clean storefront injection via Shopify Online Store 2.0 Theme App Extensions',
      'Built on Remix, Shopify Polaris, and Shopify Billing API patterns',
    ],
  },
]

export const ARCHIVE_PROJECTS = [
  {
    id: 'leheriya-exports',
    num: '05',
    title: 'Leheriya Exports',
    category: 'E-Commerce & Textile Brand',
    subtitle: 'Handcrafted Textile & Export Storefront',
    description:
      'E-commerce storefront design and development tailored for presenting traditional handcrafted textile collections, structured product catalogs, and buyer inquiry workflows.',
    role: 'Web & E-Commerce Developer',
    status: 'Client Project',
    liveUrl: null,
    tech: ['Shopify', 'Liquid', 'Responsive UI', 'E-Commerce UX'],
    highlights: [
      'Catalog architecture tailored to textile collections and variants',
      'Responsive browsing experience across desktop and mobile devices',
      'Brand-aligned visual presentation and intuitive navigation',
    ],
  },
  {
    id: 'react-ems',
    num: '06',
    title: 'React Employee Management System',
    category: 'Web Application · React',
    subtitle: 'Role-Based Task & Workforce Dashboard',
    description:
      'An interactive React application built to manage employee profiles, task assignments, live task statuses (active, completed, pending), and admin workflows cleanly.',
    role: 'Frontend / Full Stack Developer',
    status: 'Web App',
    liveUrl: null,
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'State Management'],
    highlights: [
      'Role-separated admin and employee task dashboards',
      'Real-time task assignment, filtering, and status tracking',
      'Modular React component architecture',
    ],
  },
]
