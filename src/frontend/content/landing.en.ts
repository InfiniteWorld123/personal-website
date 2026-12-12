import type { LandingCopy } from './types'

/** The one-page landing in English, as approved in the Design Lab (`docs/v2/landing.md`). */
export const landingEn: LandingCopy = {
  meta: {
    title: 'Yaman Warda · Websites and the systems behind them',
    description:
      'I build websites and the systems behind them, one by one, for small businesses and people who work for themselves. A website from €1,000, or rent it from €35 a month.',
  },
  nav: [
    { label: 'Services', hash: 'leistungen' },
    { label: 'Work', hash: 'arbeiten' },
    { label: 'Price', hash: 'preis' },
    { label: 'Questions', hash: 'fragen' },
    { label: 'Contact', hash: 'kontakt' },
  ],
  hero: {
    chip: 'German, English, Arabic',
    greeting: 'Hi, I am Yaman.',
    prefix: 'Built one by one, no site builder',
    typed: ['WEB', 'SHOP', 'SOFTWARE'],
    staticLine: 'DEVELOPER',
    headline: 'I build websites and the systems behind them.',
    sub: 'For small businesses and people who work for themselves. I build each one individually, to fit your daily work. No template, no site builder.',
    write: 'Write to me',
    whatsapp: 'WhatsApp',
    book: 'Book a call',
    availability: 'Open for new projects',
  },
  honest: {
    title: 'I am a developer, not a salesman.',
    body: 'I will not promise you Google rankings or new customers. I listen, tell you honestly what you need and what you do not, and build it so it works in everyday use.',
  },
  build: {
    eyebrow: 'Services',
    title: 'What I can build for you.',
    sub: 'You do not need to know what it is called. Tell me what should get easier.',
    items: [
      {
        name: 'A website',
        body: 'A clear place online: who you are, what you offer and how to reach you. Fast, easy to read on a phone, and in your style.',
        parts: ['Easy to read on a phone', 'Fast', 'In your style'],
      },
      {
        name: 'Website with a system',
        body: 'The website plus what saves you work behind it. You edit your own content and keep everything in one place.',
        parts: ['Enquiries in one place', 'Online booking', 'Forms', 'E-mail at your own address'],
      },
      {
        name: 'A platform of your own',
        body: 'When nothing ready-made fits you. Built for exactly the way you work.',
        parts: ['Courses', 'Client area', 'Properties', 'Vehicles'],
      },
    ],
  },
  work: {
    eyebrow: 'Work',
    title: 'What I have built.',
    sub: 'Not mock-ups. Things that run.',
    all: 'All projects',
  },
  price: {
    eyebrow: 'Price',
    title: 'What it costs',
    buy: 'A website from €1,000.',
    rent: 'Or rent it from €35 a month.',
    rest: 'For a system or a platform of your own, I give you the price once I understand what you need.',
    points: [
      'You get a written offer before anything begins.',
      'I work alone and with AI tools. That makes it faster and keeps it affordable.',
      'The domain and important accounts are in your name.',
    ],
    ask: 'Ask for a price',
  },
  process: {
    eyebrow: 'How it works',
    title: 'How it works.',
    sub: 'No jargon and no pressure. You have a say at every step.',
    steps: [
      { title: 'You write to me.', body: 'A few sentences are enough. You do not need a finished plan.' },
      { title: 'I suggest what makes sense.', body: 'Even if that is less than you expected. Then you get a written offer.' },
      { title: 'I build, you see it early.', body: 'You say what should be different while it is still easy to change.' },
      { title: 'After launch I am still there.', body: 'I fix errors within the agreed scope. If you want more later, we keep building.' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'What people often ask me.',
    sub: 'Honest answers, even when they do not win me a job.',
    items: [
      {
        question: 'Do you also do marketing or SEO?',
        answer:
          'No. I build the site technically clean: fast, good on a phone, and readable for Google. I do not do advertising, social media or promises about Google positions. Nobody can honestly promise first place.',
      },
      {
        question: 'What if I do not need anything new?',
        answer: 'Then I will tell you. If your site is fast, works on a phone and does its job, you do not need me right now.',
      },
      {
        question: 'Do you work with clients outside Germany?',
        answer:
          'Yes. I work from Erfurt and online, in German, English and Arabic. We talk by video and write by e-mail or WhatsApp.',
      },
      {
        question: 'Buy or rent, what is the difference?',
        answer:
          'When you buy, you pay once and the website is yours. When you rent, you pay monthly, with hosting and maintenance included. The minimum term is in the offer.',
      },
      {
        question: 'How long does it take?',
        answer:
          'That depends on the scope. A simple website is quick, a system takes a few weeks. I give you the date in the offer, before we start.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'I stay reachable. I fix errors within the agreed scope. If you want to change or extend something later, we do it together.',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'From my blog.',
    sub: 'What I learn at work, explained simply.',
    all: 'All articles',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Just write to me.',
    sub: 'Tell me briefly what you have in mind. I read every message myself and answer you personally.',
    other: 'Or the way you prefer',
    whatsapp: 'Write on WhatsApp',
    email: 'E-mail',
  },
  footer: {
    tagline: 'Websites and the systems behind them, built one by one for small businesses and people who work for themselves.',
    profiles: 'Profiles',
    pages: 'Pages',
    legal: 'Legal',
    blog: 'Blog',
    work: 'Work',
  },
}
