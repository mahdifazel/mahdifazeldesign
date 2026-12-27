// Every project on the site lives here. To add one, copy a block and change it.
// `services` drives the filter on /work/. `featured` puts it in the home slider.

export const serviceNames = [
  'Product Design',
  'Graphic Design',
  'Motion Graphics',
  'Design Systems',
  'Web Design',
  'AI Products',
] as const;
export type Service = (typeof serviceNames)[number];

export interface Project {
  slug: string;
  title: string;
  year: string;
  summary: string;
  body: string[];
  metrics: { value: string; label: string }[];
  services: Service[];
  href?: string;
  linkLabel?: string;
  /** Card on /work/, shown whole: use a 16:9 image */
  card?: string;
  /** Home slider: backdrop, and the screen that slides over it */
  backdrop?: string;
  screen?: { img: string; video?: string };
  featured?: boolean;
  /** Motion work has no page: the film plays right in its card on /work/ */
  film?: string;
  /** Same, for a film that lives on YouTube: the video id. The player loads only after a click. */
  youtube?: string;
  /** Same, for a film we have no file of: the page it opens in a new tab */
  watch?: string;
}

export const projects: Project[] = [
  {
    slug: 'brand-design',
    title: 'Brand & Social Design',
    year: '',
    summary: 'Posters and photo series for nine brands, each built on one idea.',
    body: [
      'Nine brands, from an ice cream shop in New Orleans to lake villas in Lugano. Each one gets a single idea, a poster and four photos for social.',
      'Self-initiated concepts, from the first idea to the finished series.',
    ],
    metrics: [
      { value: '9', label: 'Brands' },
      { value: '9', label: 'Posters' },
      { value: '36', label: 'Photos' },
    ],
    services: ['Graphic Design'],
    href: '/work/brand-design/',
    linkLabel: 'See all nine',
    card: '/img/brand/wall.webp',
    backdrop: '/img/brand/wall.webp',
    screen: { img: '/img/brand-screen.jpg', video: '/video/brand.mp4' },
    featured: true,
  },
  {
    slug: 'tino',
    title: 'Tino 24/7',
    year: '2025',
    summary: 'Severity-first triage for a round-the-clock veterinary emergency platform.',
    body: [
      'Designing trust into a 24/7 emergency platform for veterinarians, connecting clinics and practices with animal owners around the clock.',
      'The product keeps continuous cover running across a whole country while making sure no single practice carries it.',
    ],
    metrics: [
      { value: '+67%', label: 'User adoption' },
      { value: '+85%', label: 'Client satisfaction' },
      { value: '24/7', label: 'Continuous coverage' },
    ],
    services: ['Product Design', 'Design Systems'],
    href: '/work/tino/',
    card: '/img/tino-screens.webp',
    backdrop: '/img/tino-screens.webp',
    screen: { img: '/img/cover-tino.webp' },
    featured: true,
  },
  {
    slug: 'dataguard',
    title: 'DataGuard',
    year: '2023',
    summary: 'Three compliance platforms reconciled into one semantic model.',
    body: [
      'Three platforms, one source of truth. Design across Privacy, Information Security and Compliance for more than 4,000 organisations.',
      'It was never a visualisation problem. The work was one shared model, so every number on screen traces back to its source record.',
    ],
    metrics: [
      { value: '45%', label: 'Less reporting time' },
      { value: '4,000+', label: 'Organisations' },
      { value: '50+', label: 'Countries in scope' },
    ],
    services: ['Product Design', 'Design Systems'],
    href: '/work/dataguard/',
    card: '/img/dataguard-platform.webp',
    backdrop: '/img/dataguard-platform.webp',
    screen: { img: '/img/dataguard-motion.jpg', video: '/video/dataguard.mp4' },
    featured: true,
  },
  {
    slug: 'taxmaro',
    title: 'Taxmaro',
    year: '2023',
    summary: 'One HR and payroll product for tax consultants and company owners.',
    body: [
      'A dual-audience dashboard for 4,000+ German companies and tax consultancies, where payroll, time tracking and DATEV meet in one interface.',
      'Role-aware defaults mean each person lands on what they should already be looking at.',
    ],
    metrics: [
      { value: '4,000+', label: 'Companies served' },
      { value: '2', label: 'Audiences, one product' },
      { value: '1', label: 'Native DATEV flow' },
    ],
    services: ['Product Design', 'Design Systems'],
    href: '/work/taxmaro/',
    card: '/img/taxmaro-desktop.webp',
    backdrop: '/img/taxmaro-desktop.webp',
    screen: { img: '/img/taxmaro-mobile.webp', video: '/video/taxmaro.mp4' },
    featured: true,
  },
  {
    slug: 'roomready',
    title: 'RoomReady',
    year: '2020',
    summary: 'A real-time room booking product, booked in five taps and under a minute.',
    body: [
      'A meeting-space booking product designed end to end for Buzzjective, across web, iOS and Android, against a one-minute clock.',
      'The problem was not a lack of rooms. It was the lack of a real-time truth about which rooms were free.',
    ],
    metrics: [
      { value: '5', label: 'Taps to a booked room' },
      { value: '3', label: 'Platforms in parallel' },
      { value: '6', label: 'Core features shipped' },
    ],
    services: ['Product Design', 'Design Systems'],
    href: '/work/roomready/',
    card: '/img/roomready-cover.webp',
    backdrop: '/img/roomready-cover.webp',
    screen: { img: '/img/roomready-prototype.webp' },
    featured: true,
  },
  {
    slug: 'matchwerk',
    title: 'Matchwerk',
    year: '2026',
    summary: 'AI job search: five sources, duplicates merged, every role scored against your CV.',
    body: [
      'An AI job search tool for the German market, designed and built end to end. It searches five job sources at once, merges the duplicates and ranks every role by fit.',
      'A ranked list with a reason, not a longer feed.',
    ],
    metrics: [
      { value: '5', label: 'Job sources searched at once' },
      { value: '0 to 100', label: 'Match score with a reason' },
      { value: '6', label: 'Pipeline stages' },
    ],
    services: ['Product Design', 'Web Design', 'AI Products'],
    href: '/work/matchwerk/',
    card: '/img/cover-matchwerk.webp',
    backdrop: '/img/cover-matchwerk.webp',
    screen: { img: '/img/matchwerk-board.webp' },
    featured: true,
  },
  {
    slug: 'neaxaco',
    title: 'Neaxaco',
    year: '2026',
    summary: 'Loan management software for UK bridging lenders, and the site that sells it.',
    body: [
      'A home page that walks a lender through the whole loan journey, and a backoffice that runs demo requests, users and the blog.',
      'Show the product, then ask for the call. Designed and built with Claude Code.',
    ],
    metrics: [
      { value: '5', label: 'Loan stages, one walkthrough' },
      { value: '8', label: 'Product modules shown' },
      { value: '3', label: 'Backoffice jobs' },
    ],
    services: ['Web Design', 'AI Products'],
    href: '/work/neaxaco/',
    card: '/img/cover-neaxaco.webp',
    backdrop: '/img/cover-neaxaco.webp',
    screen: { img: '/img/cover-neaxaco.webp', video: '/video/neaxaco.mp4' },
    featured: true,
  },
  {
    slug: 'dataguard-film',
    title: 'DataGuard Privacy Audit',
    year: '',
    summary: 'A one-minute film that walks through the audit: every department gathers its data from its own starting point.',
    body: [],
    metrics: [],
    services: ['Motion Graphics'],
    card: '/img/dataguard-motion.jpg',
    film: '/video/dataguard-audit.mp4',
  },
  {
    slug: 'daric-film',
    title: 'What is Daric?',
    year: '',
    summary: 'A three-minute explainer for Daric, a blockchain platform for the oil market. It starts with what slows oil trading down, then shows how buyers and sellers could deal directly through smart contracts.',
    body: [],
    metrics: [],
    services: ['Motion Graphics'],
    card: '/img/daric.webp',
    youtube: 'wOOs60ZMjZQ',
  },
  {
    slug: 'daric-dots',
    title: 'Daric in One Minute',
    year: '',
    summary: 'A one-minute film for Daric, told with little more than dots and lines that gather into each idea.',
    body: [],
    metrics: [],
    services: ['Motion Graphics'],
    card: '/img/daric-dots.webp',
    watch: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:6536114116485091328/',
  },
];
