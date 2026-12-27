export const site = {
  name: 'Mahdi Fazel',
  role: 'Senior product designer',
  email: 'uinermf@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahdi-fazel',
  call: 'https://calendly.com/mahdifazel/intro-call-30-minutes',
  description:
    'Mahdi Fazel is a senior product designer in Berlin working across product, web, graphic design and motion.',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
];

export const logos = [
  { name: 'Taxmaro', src: '/img/logo-taxmaro.webp', w: 426, h: 72 },
  { name: 'DataGuard', src: '/img/logo-dataguard.webp', w: 340, h: 72 },
  { name: 'SkedPal', src: '/img/logo-skedpal.webp', w: 468, h: 72 },
  { name: 'Tino 24/7' }, // no logo file yet, so the name is set in type
  { name: 'Matchwerk', src: '/img/logo-matchwerk-mono.webp', w: 334, h: 72 },
  { name: 'Neaxaco', src: '/img/logo-neaxaco.svg', w: 370, h: 65 },
];

// Full sentences taken word for word from the longer quotes on mahdifazel.design.
export const testimonials = [
  {
    quote:
      'Mahdi quickly became an indispensable part of our team. He led the design of the Tino 24/7 web application end to end, coordinated developer teams in India and Ukraine, and integrated complex technical requirements directly into his design process.',
    by: 'Kai Först, Tino 24/7',
    img: '/img/person-kai.webp',
  },
  {
    quote:
      'Mahdi has been an incredible help while building a safe and intuitive CRM system for data protection officers, success managers, and support teams. His hard skills are only surpassed by his friendly demeanor.',
    by: 'Wiktor Nisnewitsch, FTAPI',
    img: '/img/person-wiktor.webp',
  },
  {
    quote:
      'He creates efficient, beautiful mobile and web designs and excels at developing comprehensive design systems for complex user experiences.',
    by: 'Zakaria Fatahi, Lead Software Engineer',
    img: '/img/person-zakaria.webp',
  },
];

export const services = [
  { name: 'Product Design', img: '/img/products.jpg', video: '/video/products.mp4' },
  { name: 'Graphic Design', img: '/img/brand-screen.jpg', video: '/video/brand.mp4' },
  { name: 'Motion Graphics', img: '/img/dataguard-motion.jpg', video: '/video/dataguard.mp4' },
  { name: 'Design Systems', img: '/img/tino-system.webp' },
  { name: 'Web Design', img: '/img/cover-neaxaco.webp', video: '/video/neaxaco.mp4' },
  { name: 'AI Products', img: '/img/cover-matchwerk.webp' },
] as const;

export const faqs = [
  {
    q: 'What kind of products do you work on?',
    a: 'Fintech, SaaS, B2B, B2C and AI products, mostly the parts that are genuinely hard: multi-role dashboards, permissions, compliance and cross-team workflows.',
  },
  {
    q: 'What are you usually hired for?',
    a: 'Three things, often at once: structure before screens (roles, states and permissions), flows built around decisions, and dense interfaces that stay calm to read.',
  },
  {
    q: 'Do you also do graphic design and motion?',
    a: 'Yes. Motion was part of the delivery on Tino 24/7, DataGuard, Taxmaro and RoomReady. On the graphic side, Brand & Social Design on the work page collects posters and photo series for nine brands.',
  },
  {
    q: 'How do you work with engineers?',
    a: "Embedded with the team, from discovery through to handoff. I write specs I'd want to receive, and I ship a clear v1 before a perfect deck.",
  },
  {
    q: 'Do you build products too?',
    a: 'Yes. Matchwerk and Neaxaco are both live, and I designed and built them with AI, from the first sketch to the code that runs them.',
  },
  {
    q: 'Where are you based?',
    a: 'Berlin, on CET. I work remotely with teams across the EU and the UK.',
  },
  {
    q: 'How do we get started?',
    a: 'Book a 30-minute intro call, or write to me by email with a few lines about the product.',
  },
];
