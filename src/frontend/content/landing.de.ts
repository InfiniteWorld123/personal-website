import type { LandingCopy } from './types'

/** The one-page landing in German, as approved in the Design Lab (`docs/v2/landing.md`). */
export const landingDe: LandingCopy = {
  meta: {
    title: 'Yaman Warda · Websites und die Systeme dahinter',
    description:
      'Ich baue Websites und die Systeme dahinter, einzeln für kleine Betriebe und Selbstständige. Website ab 1.000 € oder zur Miete ab 35 € im Monat.',
  },
  nav: [
    { label: 'Leistungen', hash: 'leistungen' },
    { label: 'Arbeiten', hash: 'arbeiten' },
    { label: 'Preis', hash: 'preis' },
    { label: 'Fragen', hash: 'fragen' },
    { label: 'Kontakt', hash: 'kontakt' },
  ],
  hero: {
    chip: 'Deutsch, Englisch, Arabisch',
    greeting: 'Hi, ich bin Yaman.',
    prefix: 'Einzeln gebaut, ohne Baukasten',
    typed: ['WEB-', 'SHOP-', 'SOFTWARE-'],
    staticLine: 'ENTWICKLER',
    headline: 'Ich baue Websites und die Systeme dahinter.',
    sub: 'Für kleine Betriebe und Selbstständige. Jede Lösung baue ich einzeln für dich, passend zu deinem Alltag. Keine Vorlage, kein Baukasten.',
    write: 'Schreib mir',
    whatsapp: 'WhatsApp',
    book: 'Gespräch buchen',
    availability: 'Offen für neue Projekte',
  },
  honest: {
    title: 'Ich bin Entwickler, kein Verkäufer.',
    body: 'Ich verspreche dir keine Google-Plätze und keine neuen Kunden. Ich höre zu, sage dir ehrlich, was du brauchst und was nicht, und baue es so, dass es im Alltag funktioniert.',
  },
  build: {
    eyebrow: 'Leistungen',
    title: 'Was ich für dich bauen kann.',
    sub: 'Du musst nicht wissen, wie es heißt. Erzähl mir, was einfacher werden soll.',
    items: [
      {
        name: 'Eine Website',
        body: 'Ein klarer Ort im Netz: wer du bist, was du anbietest und wie man dich erreicht. Schnell, auf dem Handy gut lesbar und in deinem Stil.',
        parts: ['Auf dem Handy gut lesbar', 'Schnell', 'In deinem Stil'],
      },
      {
        name: 'Website mit System',
        body: 'Die Website und das, was dir dahinter Arbeit abnimmt. Du änderst deine Inhalte selbst und hast alles an einem Ort.',
        parts: ['Anfragen an einem Ort', 'Online-Termine', 'Formulare', 'E-Mail mit eigener Adresse'],
      },
      {
        name: 'Eine eigene Plattform',
        body: 'Wenn es nichts Fertiges gibt, das zu dir passt. Gebaut für genau deinen Ablauf.',
        parts: ['Kurse', 'Kundenbereich', 'Immobilien', 'Fahrzeuge'],
      },
    ],
  },
  work: {
    eyebrow: 'Arbeiten',
    title: 'Was ich gebaut habe.',
    sub: 'Keine Entwürfe, sondern Dinge, die laufen.',
    all: 'Alle Projekte',
  },
  price: {
    eyebrow: 'Preis',
    title: 'Was es kostet',
    buy: 'Eine Website ab 1.000 €.',
    rent: 'Oder zur Miete ab 35 € im Monat.',
    rest: 'Für ein System oder eine eigene Plattform nenne ich dir den Preis, sobald ich verstanden habe, was du brauchst.',
    points: [
      'Du bekommst ein schriftliches Angebot, bevor irgendetwas beginnt.',
      'Ich arbeite allein und mit KI-Werkzeugen. Deshalb geht es schneller und bleibt bezahlbar.',
      'Domain und wichtige Zugänge laufen auf deinen Namen.',
    ],
    ask: 'Preis anfragen',
  },
  process: {
    eyebrow: 'Ablauf',
    title: 'So läuft es ab.',
    sub: 'Ohne Fachwörter und ohne Druck. Du entscheidest an jedem Schritt mit.',
    steps: [
      { title: 'Du schreibst mir.', body: 'Ein paar Sätze reichen. Einen fertigen Plan brauchst du nicht.' },
      {
        title: 'Ich schlage vor, was sinnvoll ist.',
        body: 'Auch wenn das weniger ist, als du dachtest. Danach bekommst du ein schriftliches Angebot.',
      },
      { title: 'Ich baue, du siehst früh mit.', body: 'Du sagst, was anders sein soll, solange es noch einfach zu ändern ist.' },
      {
        title: 'Nach dem Start bin ich weiter da.',
        body: 'Fehler im vereinbarten Umfang behebe ich. Wenn du später mehr willst, bauen wir weiter.',
      },
    ],
  },
  faq: {
    eyebrow: 'Fragen',
    title: 'Was Leute mich oft fragen.',
    sub: 'Ehrliche Antworten, auch wenn sie mir keinen Auftrag bringen.',
    items: [
      {
        question: 'Machst du auch Marketing oder SEO?',
        answer:
          'Nein. Ich baue die Seite technisch sauber: schnell, gut auf dem Handy und so, dass Google sie lesen kann. Werbung, Social Media und Versprechen über Google-Plätze mache ich nicht. Platz 1 kann niemand seriös versprechen.',
      },
      {
        question: 'Was, wenn ich gar nichts Neues brauche?',
        answer:
          'Dann sage ich dir das. Wenn deine Seite schnell ist, auf dem Handy funktioniert und ihren Zweck erfüllt, brauchst du mich gerade nicht.',
      },
      {
        question: 'Arbeitest du auch mit Kunden außerhalb Deutschlands?',
        answer:
          'Ja. Ich arbeite von Erfurt aus und online, auf Deutsch, Englisch und Arabisch. Wir sprechen per Video und schreiben per E-Mail oder WhatsApp.',
      },
      {
        question: 'Kaufen oder mieten, was ist der Unterschied?',
        answer:
          'Beim Kauf zahlst du einmal, und die Website gehört dir. Bei der Miete zahlst du monatlich, Hosting und Wartung sind dabei. Die Mindestlaufzeit steht im Angebot.',
      },
      {
        question: 'Wie lange dauert es?',
        answer:
          'Das hängt vom Umfang ab. Eine einfache Website geht schnell, ein System braucht einige Wochen. Den Termin nenne ich dir im Angebot, bevor wir anfangen.',
      },
      {
        question: 'Was passiert nach dem Start?',
        answer:
          'Ich bin weiter erreichbar. Fehler im vereinbarten Umfang behebe ich. Wenn du später etwas ändern oder erweitern willst, machen wir das zusammen.',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Aus meinem Blog.',
    sub: 'Was ich bei der Arbeit lerne, einfach erklärt.',
    all: 'Alle Artikel',
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Schreib mir einfach.',
    sub: 'Erzähl kurz, was du vorhast. Ich lese jede Nachricht selbst und antworte dir persönlich.',
    other: 'Oder so, wie es dir lieber ist',
    whatsapp: 'Auf WhatsApp schreiben',
    email: 'E-Mail',
  },
  footer: {
    tagline: 'Websites und die Systeme dahinter, einzeln gebaut für kleine Betriebe und Selbstständige.',
    profiles: 'Profile',
    pages: 'Seiten',
    legal: 'Rechtliches',
    blog: 'Blog',
    work: 'Arbeiten',
  },
}
