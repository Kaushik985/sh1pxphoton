/**
 * Centralized content for the Ship × Photon House hackathon site.
 * Edit copy / dates / lists here — components import from this module
 * so non-engineers can change content without touching JSX.
 */

export const EVENT = {
  name: "Ship × Photon House",
  shortName: "S × P",
  tagline: "The Invisible Hack.",
  blurb:
    "48 hours. No web. No mobile. Just iMessage, WhatsApp, and SMS. Build an agent that lives where people actually talk — then pitch it to three judges Sunday morning.",
  startISO: "2026-06-26T10:00:00-07:00",
  endISO: "2026-06-28T10:00:00-07:00",
  dateLabel: "June 26–28, 2026",
  hoursLabel: "Fri 10 AM → Sun 10 AM",
  durationLabel: "48-Hour",
  judging:
    "Judged on the Skill you contribute to the official Photon Skills Repo.",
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
    title: "The Caretaker",
    question: "Build agents for the people who can't keep up.",
    detail:
      "Elderly care, accessibility, the 'Hey Grandma' use case. Make tech that feels like a phone call from someone who actually listens.",
  },
  {
    number: "02",
    title: "The Personal Concierge",
    question: "Agents that do the boring stuff so you don't have to.",
    detail:
      "Web actions via text. Booking, ordering, filling forms, checking on things. Use openbrowserclaw to turn a chat thread into a real assistant.",
  },
  {
    number: "03",
    title: "The Professional",
    question: "Slack-to-iMessage for the founder who's online at 2 AM.",
    detail:
      "The native professional. Bridge work tools to wherever the founder actually is — group chats, late-night threads, the drive home.",
  },
] as const;

export interface ScheduleItem {
  day: string;
  time: string;
  title: string;
  desc: string;
  tag: string;
}

export const SCHEDULE: readonly ScheduleItem[] = [
  {
    day: "Fri",
    time: "9:30 AM",
    title: "Check-in & Breakfast",
    desc: "Coffee, bagels, name tags. Meet as many strangers as your caffeine can handle.",
    tag: "Arrive",
  },
  {
    day: "Fri",
    time: "10:00 AM",
    title: "Opening Keynote",
    desc: "The constraint revealed. Tracks introduced. Judges introduced. Be on time.",
    tag: "Keynote",
  },
  {
    day: "Fri",
    time: "11:00 AM",
    title: "Hack Starts",
    desc: "Clock's running. Pick a track. Mentor pods open. No web UIs allowed — we mean it.",
    tag: "Build",
  },
  {
    day: "Fri",
    time: "1:00 PM",
    title: "Lunch + Lightning Intros",
    desc: "Eat. Tell the room what you're building in 30 seconds. Steal ideas shamelessly.",
    tag: "Social",
  },
  {
    day: "Fri",
    time: "7:00 PM",
    title: "Dinner + Checkpoint Demos",
    desc: "Eight hours in. Show what you've got. Take the feedback. Refactor.",
    tag: "Checkpoint",
  },
  {
    day: "Fri",
    time: "11:00 PM",
    title: "Late-Night Office Hours",
    desc: "Coffee restocked. Mentors not asleep yet. This is when the good ideas show up.",
    tag: "Mentor",
  },
  {
    day: "Sat",
    time: "12:00 AM",
    title: "Midnight Snack Drop",
    desc: "We feed you. You keep shipping.",
    tag: "Fuel",
  },
  {
    day: "Sat",
    time: "9:00 AM",
    title: "Breakfast · Halfway Sync",
    desc: "24 hours down, 24 to go. Quick round-the-room check-in. What's working, what's not.",
    tag: "Sprint",
  },
  {
    day: "Sat",
    time: "1:00 PM",
    title: "Lunch · Pivot or Polish",
    desc: "Last reasonable moment to change scope. Eat. Decide. Commit.",
    tag: "Checkpoint",
  },
  {
    day: "Sat",
    time: "7:00 PM",
    title: "Dinner · Friction Check",
    desc: "Find the weakest part of your demo. Fix it before you sleep. Or don't sleep.",
    tag: "Checkpoint",
  },
  {
    day: "Sat",
    time: "11:00 PM",
    title: "Photon API Office Hours",
    desc: "Photon engineers on call. Bring your iMessage / WhatsApp / SMS questions.",
    tag: "Mentor",
  },
  {
    day: "Sun",
    time: "6:00 AM",
    title: "Sunrise Breakfast + Final Sprint",
    desc: "Three hours left. Cut the features that aren't working. Make the demo bulletproof.",
    tag: "Sprint",
  },
  {
    day: "Sun",
    time: "9:00 AM",
    title: "Hack Ends · Set Up Demos",
    desc: "Step away from the laptop. Test your demo on real devices. Breathe.",
    tag: "Stop",
  },
  {
    day: "Sun",
    time: "9:30 AM",
    title: "Final Demos",
    desc: "Three minutes each. Live, in front of three judges and the whole room.",
    tag: "Demos",
  },
  {
    day: "Sun",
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
      "You've got an idea and a hunch about who it's for. Bring both. By Sunday morning it'll have actual users or actual feedback.",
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
    title: "The Hardware",
    amount: "Mac Mini",
    desc: "For the winning team. One each. The kind of upgrade you don't expense.",
  },
  {
    title: "The Merch",
    amount: "Photon Swag Pack",
    desc: "Hoodies, stickers, hardware-tier dev gear. Wear the constraint with pride.",
  },
  {
    title: "The Pipeline",
    amount: "Ship Cohort Interview",
    desc: "Fast-tracked. Skip the line on the founder cohort application.",
  },
] as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: readonly FaqItem[] = [
  {
    q: "Who can join?",
    a: "Anyone who can stay up for 48 hours and ship something on Photon's APIs. Students, indie hackers, full-time engineers, people who started coding last month — all welcome.",
  },
  {
    q: "Do I need a team?",
    a: "Nope. Roll up solo and we'll match you with people in the first hour. Or bring your own crew. Teams are 1 to 4. Whatever works.",
  },
  {
    q: "What if I'm a beginner?",
    a: "Come anyway. Mentors are there to unstick you, and Photon's APIs are designed to be approachable. Plenty of room to learn.",
  },
  {
    q: "What's the catch with no web or mobile UIs?",
    a: "The whole point. You build on iMessage, WhatsApp, or SMS — wherever your users actually live. Photon gives you the omnichannel APIs to do it.",
  },
  {
    q: "What do you provide?",
    a: "Seven meals, unlimited coffee, wifi that actually works, mentor pods, swag, and a couch for napping. Bring a laptop. And your charger. Seriously, do not forget the charger.",
  },
  {
    q: "Where exactly?",
    a: "Photon House in San Francisco. We'll send the address 48 hours before the event to everyone who's registered.",
  },
  {
    q: "What about IP and ownership?",
    a: "It's all yours. No equity, no rights grab, no fine print. We just ask you contribute your winning Skill to the open Photon Skills Repo.",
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
    name: "SH1P",
    url: "https://www.ship-studio.co/",
    status: "confirmed",
  },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
  { name: "Your logo here", status: "placeholder" },
] as const;

export const STATS = [
  { value: "48", label: "hours" },
  { value: "~30", label: "builders" },
  { value: "3", label: "judges" },
] as const;

export const SOCIAL_LINKS = [
  { label: "SH1P", url: "https://www.ship-studio.co/" },
  { label: "Photon", url: "https://photon.codes/" },
  { label: "GitHub", url: "https://github.com/Kaushik985" },
] as const;
