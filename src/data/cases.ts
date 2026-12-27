// The page of each product at /work/<slug>/. Facts come from mahdifazel.design; don't add any that aren't there.
// Titles, metrics and services come from projects.ts.

export interface Media {
  img: string;
  alt: string;
  /** Loops silently while on screen */
  video?: string;
  /** Plays on click, with sound and controls */
  film?: string;
  caption?: string;
}

export interface Case {
  slug: string;
  line: string;
  intro: string;
  facts: [string, string][];
  live?: { href: string; label: string };
  blocks: { title: string; text: string }[];
  /** The first one runs full width. All are shown whole, so use 16:9. */
  media: Media[];
}

export const cases: Case[] = [
  {
    slug: 'tino',
    line: 'Round-the-clock emergency care for animals.',
    intro: 'Tino 24/7 is the software behind the veterinary emergency service in Germany. It connects clinics and practices with animal owners at any hour, and shares the night shifts fairly between them.',
    facts: [['Role', 'Senior product designer'], ['Year', '2025 to present'], ['Industry', 'Veterinary emergency care'], ['Delivered', 'System, product, motion']],
    blocks: [
      { title: 'The problem', text: "Day-and-night clinics are few, often far away, and quickly overwhelmed. Someone searching at 3am can't tell which centre is actually staffed, and the centre that answers most often is the one closest to burning out." },
      { title: 'What I designed', text: "Germany is divided into 17 chambers with small clusters of vets inside them, so a night's cover is arranged locally and fairly. Around that sit ten modules, from the scheduler to call history, on one design system for web, iOS and Android." },
      { title: 'What changed', text: 'Practices can check for themselves that the rota is fair before they join it. User adoption rose 67% and client satisfaction 85%.' },
    ],
    media: [
      { img: '/img/tino-screens.webp', alt: 'Tino 24/7 screens: the dashboard, call history, login, year planner and availability settings' },
      { img: '/img/tino-system.webp', alt: 'The Tino 24/7 design system: type, icons, colour, tokens and the pipeline to web, iOS and Android' },
      { img: '/img/tino-wireframes.webp', alt: 'Tino 24/7 wireframes: the shift planner with its filters and dialogs' },
    ],
  },
  {
    slug: 'dataguard',
    line: 'Three platforms, one source of truth.',
    intro: 'DataGuard helps more than 4,000 organisations with privacy, information security and compliance. I worked across all three platforms and brought their reporting together.',
    facts: [['Role', 'Product designer'], ['Year', '2020 to 2023'], ['Industry', 'Compliance, privacy, infosec'], ['Delivered', 'System, product, motion']],
    blocks: [
      { title: 'The problem', text: 'Compliance officers, consultants and sales leaders worked in three separate products, and each one calculated its own version of the same number. Putting a report together took days.' },
      { title: 'What I designed', text: "One shared model that all three platforms read from, so the same figure can't disagree with itself. On top of it: a new monitoring dashboard, a pattern library for all three products, a contracts workflow, and motion that guides people through an audit." },
      { title: 'What changed', text: 'Reporting time fell by 45%, and the support tickets that used to follow every reporting cycle largely stopped.' },
    ],
    media: [
      { img: '/img/dataguard-platform.webp', alt: 'The DataGuard platform on a monitor, with contract details and reporting cards in front of it' },
      { img: '/img/dataguard-motion.jpg', film: '/video/dataguard-audit.mp4', alt: 'The Privacy Audit film', caption: 'The Privacy Audit film, one minute, with sound' },
      { img: '/img/dataguard-report.webp', alt: 'The DataGuard annual privacy report for 2021, in German', caption: 'Annual privacy report' },
    ],
  },
  {
    slug: 'taxmaro',
    line: 'Payroll for two very different people.',
    intro: 'Taxmaro is an HR and payroll product used by more than 4,000 German companies and tax consultancies. Payroll, time tracking and DATEV meet in one interface.',
    facts: [['Role', 'UI/UX designer'], ['Year', '2023'], ['Industry', 'HR, payroll, fintech'], ['Delivered', 'System, product, motion']],
    blocks: [
      { title: 'The problem', text: 'Tax consultants and in-house HR teams worked on the same payroll through spreadsheets, email and DATEV, and none of them talked to each other. Every handoff was a chance to lose a figure.' },
      { title: 'What I designed', text: 'One product with two starting points. Consultants arrive at a ranked view of every client that needs attention. Owners see one team, one month, and whether it is ready. The components are the same; only the default view changes.' },
      { title: 'What changed', text: 'One path now runs from personnel file to time tracking to payroll to DATEV export, instead of a consultant app and an owner app drifting apart.' },
    ],
    media: [
      { img: '/img/taxmaro-desktop.webp', alt: 'Taxmaro on the desktop: employees, payroll master data and the absence calendar' },
      { img: '/img/taxmaro-mobile-film.webp', video: '/video/taxmaro-mobile.mp4', alt: 'Taxmaro Personal on a phone, in motion' },
    ],
  },
  {
    slug: 'roomready',
    line: 'A meeting room in five taps.',
    intro: 'RoomReady is a meeting room booking product for Buzzjective, on web, iOS and Android. I designed it end to end, from the first interviews to the shipped app.',
    facts: [['Role', 'Product designer, end to end'], ['Year', '2019 to 2020'], ['Industry', 'Workplace productivity'], ['Delivered', 'System, product, motion']],
    blocks: [
      { title: 'The problem', text: 'There were enough rooms. Nobody could tell which ones were free. Interviews, a survey with 140 people and 38 tracked booking attempts showed that people give up after about a minute.' },
      { title: 'What I designed', text: 'A view people can trust about what is free right now, and a booking flow of five taps. Testing turned the date list into a timeline and added a “book next slot” shortcut, which became the most used feature.' },
      { title: 'What changed', text: 'RoomReady shipped on three platforms with one design system, and booking stayed under a minute on every device tested.' },
    ],
    media: [
      { img: '/img/roomready-cover.webp', alt: 'RoomReady cover with geometric shapes and a photo of a team meeting' },
      { img: '/img/roomready-prototype.webp', alt: 'The RoomReady schedule: meeting rooms side by side with their bookings' },
      { img: '/img/roomready-mobile-screens.webp', alt: 'RoomReady on a phone: room list, room detail, day schedule and booking form' },
      { img: '/img/roomready-personas.webp', alt: 'The two personas, Leonie Fischer and Alexander Weber, with their needs' },
      { img: '/img/roomready-style-guide.webp', alt: 'The RoomReady style guide: colours, buttons, components and type' },
    ],
  },
  {
    slug: 'matchwerk',
    line: 'Real jobs, matched to your CV.',
    intro: 'Matchwerk is an AI job search tool for the German market. It searches five job sources at once, merges the duplicates and ranks every role by how well it fits. I designed it and built it.',
    facts: [['Role', 'Designer and builder'], ['Year', '2026'], ['Type', 'Personal, live product'], ['Built with', 'Next.js, PostgreSQL, AI']],
    live: { href: 'https://matchwerk.app/', label: 'Open matchwerk.app' },
    blocks: [
      { title: 'The problem', text: 'Looking for a job in Germany means checking the same boards every day, scrolling past the same role on three of them, and guessing which ones fit. It started as my own tool for that search.' },
      { title: 'What I designed', text: 'One ranked list instead of five feeds. Matchwerk reads your CV once, then gives every job a score from 0 to 100, a short reason, and the skills you are missing. Applications move through six stages, from inbox to offer.' },
      { title: 'Where it is now', text: 'It is live, open to more than one account, and works for any profession. If a source is not connected it shows as inactive, never as sample listings.' },
    ],
    media: [
      { img: '/img/cover-matchwerk.webp', alt: 'The Matchwerk sign-in page beside a “We are hiring” illustration' },
      { img: '/img/matchwerk-board.webp', alt: 'The Matchwerk board: ranked jobs with counts and tabs from inbox to archived' },
      { img: '/img/matchwerk-card.webp', alt: 'A Matchwerk job card scored 98, with the reason underneath' },
    ],
  },
  {
    slug: 'neaxaco',
    line: 'A whole loan, explained in one scroll.',
    intro: 'Neaxaco is loan management software for UK bridging lenders. I designed and built its website, and the backoffice behind it, with Claude Code.',
    facts: [['Role', 'Designer and builder'], ['Year', '2026'], ['Type', 'Live website, backoffice'], ['Built with', 'Claude Code']],
    live: { href: 'https://neaxaco.com/', label: 'Open neaxaco.com' },
    blocks: [
      { title: 'The problem', text: 'The software runs the whole life of a loan, from enquiry to redemption. That is a lot to take in before deciding whether a demo is worth thirty minutes.' },
      { title: 'What I designed', text: 'A home page that shows the product instead of describing it. It follows one loan through five stages, then shows the modules, the roles and the prices. By the time the demo form appears, the reader has already seen the software working.' },
      { title: 'Where it is now', text: 'The site is live. Demo requests, users and blog posts are all handled in the backoffice, without a developer.' },
    ],
    media: [
      { img: '/img/cover-neaxaco.webp', video: '/video/neaxaco.mp4', alt: 'The Neaxaco home page, scrolling from the hero through the loan journey' },
      { img: '/img/cover-neaxaco.webp', alt: 'The Neaxaco hero: loan management software from enquiry to redemption' },
      { img: '/img/neaxaco-platform.webp', alt: 'The platform section of the Neaxaco site: every loan, on one screen' },
    ],
  },
];
