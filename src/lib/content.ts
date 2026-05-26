/**
 * Centralized content for the Ship × Photon House hackathon site.
 * Edit copy / dates / lists here — components import from this module
 * so non-engineers can change content without touching JSX.
 */

export const EVENT = {
  name: "Ship × Photon House",
  shortName: "S × P",
  tagline: "24 hours. One build. One night.",
  blurb:
    "A 24-hour hackathon for builders, designers, and founders. Show up Wednesday morning. Ship something real by Thursday morning.",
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
    question:
      "What does an app look like when the interface is an agent, not a screen?",
    detail:
      "Build something a user talks to, not clicks through. iMessage, WhatsApp, Slack, voice — pick a channel and make it feel native.",
  },
  {
    number: "02",
    title: "Distribution Hacks",
    question:
      "How do you ship a product that finds its users instead of waiting?",
    detail:
      "Outbound, viral loops, embeds, marketplaces. Show us a growth mechanism that isn't paid ads.",
  },
  {
    number: "03",
    title: "Open Track",
    question: "Build whatever makes you obsessed.",
    detail:
      "No theme. We'll judge on velocity, taste, and how alive the demo feels at 9 AM Thursday.",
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
    desc: "Badges, espresso, and your first round of intros. Form a team or arrive solo.",
    tag: "Arrive",
  },
  {
    day: "Wed",
    time: "10:00 AM",
    title: "Opening Keynote",
    desc: "Ship × Photon — the thesis behind tonight. Tracks revealed. Judges introduced.",
    tag: "Keynote",
  },
  {
    day: "Wed",
    time: "11:00 AM",
    title: "Hack Starts",
    desc: "The clock starts. Mentor pods open across the house. Pick your track or go open.",
    tag: "Build",
  },
  {
    day: "Wed",
    time: "1:00 PM",
    title: "Lunch + Lightning Intros",
    desc: "Eat together. 30-second project intros around the room.",
    tag: "Social",
  },
  {
    day: "Wed",
    time: "6:00 PM",
    title: "Dinner + Check-in Demos",
    desc: "Show what you've built in 6 hours. Honest feedback. Refactor your plan.",
    tag: "Checkpoint",
  },
  {
    day: "Wed",
    time: "11:00 PM",
    title: "Late-Night Office Hours",
    desc: "Mentors stick around. Coffee restocked. The quiet stretch where the real work happens.",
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
    desc: "Three hours left. Polish the demo. Cut the scope. Make it work, not perfect.",
    tag: "Sprint",
  },
  {
    day: "Thu",
    time: "9:00 AM",
    title: "Hack Ends",
    desc: "Tools down. Set up your demo station. Stretch.",
    tag: "Stop",
  },
  {
    day: "Thu",
    time: "9:30 AM",
    title: "Final Demos",
    desc: "Three minutes each. Live, in front of judges and the whole room.",
    tag: "Demos",
  },
  {
    day: "Thu",
    time: "10:00 AM",
    title: "Awards + Group Photo",
    desc: "Winners announced. Photo on the steps. Go sleep.",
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
      "Engineers shipping in any stack. The ones who can go from idea to deploy without three meetings first.",
    bullets: [
      "Write the code that runs the demo",
      "Pick a track or go open",
      "Mentor pods on call all night",
    ],
  },
  {
    title: "Designers",
    count: "~20 spots",
    detail:
      "UI, UX, motion, brand. People who can tell when a product feels alive vs. when it just works.",
    bullets: [
      "Own the demo's first impression",
      "Pair with builders on real flows",
      "Show your craft on the projector",
    ],
  },
  {
    title: "Founders",
    count: "~10 spots",
    detail:
      "Validating distribution, not just an idea. You bring the customer hypothesis we can test in 24 hours.",
    bullets: [
      "Frame the user problem on Day 0",
      "Talk to real users mid-hack",
      "Pitch the demo, not the deck",
    ],
  },
] as const;

export interface Prize {
  emoji: string;
  title: string;
  amount: string;
  desc: string;
}

export const PRIZES: readonly Prize[] = [
  {
    emoji: "🥇",
    title: "Grand Prize",
    amount: "$TBA",
    desc: "Best overall hack. Picked by the room and the judges. Velocity counts.",
  },
  {
    emoji: "🚀",
    title: "Best Distribution Hack",
    amount: "$TBA",
    desc: "Sharpest answer to 'how does this find users?' Bonus points for a real signup live on stage.",
  },
  {
    emoji: "⚡",
    title: "Best Agent-Native Demo",
    amount: "$TBA",
    desc: "The hack that makes you forget there used to be a screen. Voice, chat, or anything weirder.",
  },
] as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: readonly FaqItem[] = [
  {
    q: "Who can join?",
    a: "Builders, designers, and founders at any stage. We're optimizing for people who ship — students, indie hackers, and early-stage operators all welcome. If you can show up for 24 hours and put something in front of judges, you're in.",
  },
  {
    q: "Do I need a team?",
    a: "No. Show up solo and we'll help you find collaborators in the first hour. Teams are 1–4 people. You can also bring your own crew.",
  },
  {
    q: "What if I'm a beginner?",
    a: "Come anyway. Mentors are there to unblock you, and a track like Distribution is just as much about story and pitch as it is about code.",
  },
  {
    q: "What do you provide?",
    a: "Meals (breakfast, lunch, dinner, midnight snack, Thursday breakfast), coffee on demand, wifi, mentor pods, swag, and a place to crash if you need to nap. Bring your own laptop.",
  },
  {
    q: "Where exactly?",
    a: "Photon House in San Francisco. Exact address goes out 48 hours before the event to confirmed registrants.",
  },
  {
    q: "What about IP and ownership?",
    a: "You keep everything you build. We don't take equity, code, or rights to your work. We just want to see what you ship.",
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

export interface GalleryImage {
  src: string;
  alt: string;
}

const UNSPLASH = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const GALLERY: readonly GalleryImage[] = [
  {
    src: UNSPLASH("photo-1551434678-e076c223a692"),
    alt: "Hands on a keyboard during a hack session",
  },
  {
    src: UNSPLASH("photo-1517048676732-d65bc937f952"),
    alt: "Team huddle at a whiteboard",
  },
  {
    src: UNSPLASH("photo-1556761175-5973dc0f32e7"),
    alt: "Demo presentation in front of an audience",
  },
  {
    src: UNSPLASH("photo-1559136555-9303baea8ebd"),
    alt: "Whiteboard sketches mid-session",
  },
  {
    src: UNSPLASH("photo-1521737604893-d14cc237f11d"),
    alt: "Group photo of a hackathon cohort",
  },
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
