/**
 * Centralized content for the Ship × Photon House hackathon site.
 * Edit copy / dates / lists here — components import from this module
 * so non-engineers can change content without touching JSX.
 */

export const EVENT = {
  name: "Ship × Photon House",
  shortName: "S × P",
  tagline: "24 hours. One build. Zero sleep.",
  blurb:
    "Wake up Wednesday, lock yourself in Photon House, and try to ship something real before the sun comes up Thursday. That's it. That's the whole pitch.",
  startISO: "2026-06-17T10:00:00-07:00",
  endISO: "2026-06-18T10:00:00-07:00",
  dateLabel: "June 17–18, 2026",
  hoursLabel: "10:00 AM Wed → 10:00 AM Thu",
  venue: "Photon House, San Francisco",
  registerCtaLabel: "Reserve your spot",
  cohortLabel: "S1 — 2026",
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: "#hero", label: "Event" },
  { href: "#about", label: "About" },
  { href: "#tracks", label: "Tracks" },
  { href: "#schedule", label: "Schedule" },
  { href: "#prizes", label: "Prizes" },
  { href: "#faq", label: "FAQ" },
  { href: "#register", label: "Register" },
] as const;

export interface Track {
  number: string;
  title: string;
  question: string;
  detail: string;
}

export const TRACKS: readonly Track[] = [
  {
    number: "01",
    title: "Agent-Native UX",
    question: "Build something that doesn't need a screen.",
    detail:
      "Drop your product into iMessage, Slack, WhatsApp, or whatever weird channel makes sense. Bonus points if it feels less like a chatbot and more like a friend who's good at their job.",
  },
  {
    number: "02",
    title: "Distribution Hacks",
    question: "Make people use your thing without you having to ask.",
    detail:
      "Cold outbound, embeds, viral loops, marketplaces. Any growth move that doesn't involve a credit card and Google Ads.",
  },
  {
    number: "03",
    title: "Open Track",
    question: "Build whatever you can't stop thinking about.",
    detail:
      "No rules. No theme. If it makes us go 'wait, how'd you do that' at 9 AM Thursday, you're winning.",
  },
] as const;

export interface ScheduleItem {
  time: string;
  day: "Wed" | "Thu";
  title: string;
  desc: string;
  tag: string;
}

export const SCHEDULE: readonly ScheduleItem[] = [
  {
    day: "Wed",
    time: "9:30 AM",
    title: "Check-in & Breakfast",
    desc: "Coffee, bagels, name tags. Meet as many strangers as your caffeine can handle.",
    tag: "Arrive",
  },
  {
    day: "Wed",
    time: "10:00 AM",
    title: "Opening Keynote",
    desc: "The actual reason we're all here. Tracks, judges, ground rules. Be on time.",
    tag: "Keynote",
  },
  {
    day: "Wed",
    time: "11:00 AM",
    title: "Hack Starts",
    desc: "Clock's running. Pick a track or go rogue. Mentors are floating around if you get stuck.",
    tag: "Build",
  },
  {
    day: "Wed",
    time: "1:00 PM",
    title: "Lunch + Lightning Intros",
    desc: "Eat. Tell the room what you're building in 30 seconds. Steal ideas shamelessly.",
    tag: "Social",
  },
  {
    day: "Wed",
    time: "6:00 PM",
    title: "Dinner + Check-in Demos",
    desc: "Six hours in. Show what you've got. Take the feedback. Cry if you need to. Keep going.",
    tag: "Checkpoint",
  },
  {
    day: "Wed",
    time: "11:00 PM",
    title: "Late-Night Office Hours",
    desc: "Coffee restocked. Mentors not asleep yet. This is when the good ideas actually happen.",
    tag: "Mentor",
  },
  {
    day: "Thu",
    time: "12:00 AM",
    title: "Midnight Snack Drop",
    desc: "We feed you. You keep shipping.",
    tag: "Fuel",
  },
  {
    day: "Thu",
    time: "6:00 AM",
    title: "Breakfast + Final Sprint",
    desc: "Three hours left. Cut the features that aren't working. We mean it.",
    tag: "Sprint",
  },
  {
    day: "Thu",
    time: "9:00 AM",
    title: "Hack Ends",
    desc: "Step away from the laptop. Set up your demo. Touch grass for ten minutes.",
    tag: "Stop",
  },
  {
    day: "Thu",
    time: "9:30 AM",
    title: "Final Demos",
    desc: "Three minutes each. Live, in front of everyone. No slides allowed (mostly kidding).",
    tag: "Demos",
  },
  {
    day: "Thu",
    time: "10:00 AM",
    title: "Awards + Group Photo",
    desc: "Winners announced. Photo on the steps. Then go home and pass out.",
    tag: "Close",
  },
] as const;

export interface Role {
  title: string;
  count: string;
  detail: string;
  bullets: readonly string[];
}

export const ROLES: readonly Role[] = [
  {
    title: "Builders",
    count: "~50 spots",
    detail:
      "If 'just ship it' is your love language, this is for you. Any stack, any level. We don't care what's in your editor.",
    bullets: [
      "Write the code that runs the demo",
      "Pick a track or go rogue",
      "Mentors around all night when you get stuck",
    ],
  },
  {
    title: "Designers",
    count: "~20 spots",
    detail:
      "UI, UX, motion, brand — anyone whose pixels make people stop scrolling. Pair with a builder and make their demo look unfair.",
    bullets: [
      "Own the demo's first impression",
      "Pair with builders on real flows",
      "Make the projector earn its keep",
    ],
  },
  {
    title: "Founders",
    count: "~10 spots",
    detail:
      "You've got an idea and a hunch about who it's for. Bring both. By Thursday morning it'll have actual users or actual feedback.",
    bullets: [
      "Frame the problem before anyone writes code",
      "Talk to real users mid-hack",
      "Pitch the demo, not the deck",
    ],
  },
] as const;

export interface Prize {
  title: string;
  amount: string;
  desc: string;
}

export const PRIZES: readonly Prize[] = [
  {
    title: "Grand Prize",
    amount: "$TBA",
    desc: "The hack everyone's still talking about over brunch on Sunday. Judges pick; the room weighs in.",
  },
  {
    title: "Best Distribution Hack",
    amount: "$TBA",
    desc: "For the team that figures out how their thing actually gets in front of people. Extra credit if you collect a real signup mid-demo.",
  },
  {
    title: "Best Agent-Native Demo",
    amount: "$TBA",
    desc: "Whoever builds the thing that doesn't feel like an app. Chat, voice, telepathy — surprise us.",
  },
] as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: readonly FaqItem[] = [
  {
    q: "Who can join?",
    a: "Anyone who can stay up for 24 hours and put something on a projector at the end. Students, indie hackers, full-time engineers, people who started coding last month — all welcome.",
  },
  {
    q: "Do I need a team?",
    a: "Nope. Roll up solo and we'll match you with people in the first hour. Or bring your own crew. Teams are 1 to 4. Whatever works.",
  },
  {
    q: "What if I'm a beginner?",
    a: "Come anyway. Mentors are there to unstick you, and the Distribution track is way more about story than code. Plenty of room to learn.",
  },
  {
    q: "What do you provide?",
    a: "Five meals, unlimited coffee, wifi that actually works, mentor pods, swag, and a couch for napping. Bring a laptop. And your charger. Seriously, do not forget the charger.",
  },
  {
    q: "Where exactly?",
    a: "Photon House in San Francisco. We'll send the address 48 hours before the event to everyone who's registered.",
  },
  {
    q: "What about IP and ownership?",
    a: "It's all yours. No equity, no rights grab, no fine print. We just want to be in the room when you build it.",
  },
] as const;

export interface Sponsor {
  name: string;
  url?: string;
  status: "confirmed" | "placeholder";
}

export const SPONSORS: readonly Sponsor[] = [
  { name: "Photon", url: "https://photon.codes/", status: "confirmed" },
  {
    name: "Ship Studio",
    url: "https://www.ship-studio.co/",
    status: "confirmed",
  },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
] as const;

export const STATS = [
  { value: "24", label: "hours" },
  { value: "~80", label: "hackers" },
  { value: "1", label: "demo morning" },
] as const;

export const SOCIAL_LINKS = [
  { label: "Ship Studio", url: "https://www.ship-studio.co/" },
  { label: "Photon", url: "https://photon.codes/" },
  { label: "GitHub", url: "https://github.com/Kaushik985" },
] as const;
