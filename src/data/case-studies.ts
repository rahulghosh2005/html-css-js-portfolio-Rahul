import { asset } from "@/lib/asset";
export type WorkCategory = "Engineering" | "Art direction" | "Startups" | "Music";

export interface CaseStudy {
  slug: string;
  title: string;
  category: WorkCategory;
  discipline: string;
  status: string;
  description: string;
  tools: string[];
  notes: { title: string; text: string }[];
  images?: { src: string; alt: string; caption: string }[];
  liveUrl?: string;
  audioSrc?: string;
  instagramEmbedUrl?: string;
}

const tokyo = {
  src: asset("/media/yuunme-tokyo-popup.jpg"),
  alt: "Yuunme Tokyo pop-up poster",
  caption: "Tokyo · April 29, 2026 · Event poster",
};
const vancouver = {
  src: asset("/media/yuunme-vancouver-popup.jpg"),
  alt: "Yuunme Vancouver pop-up poster",
  caption: "Vancouver · August 15 to 16, 2026 · Yuunme × Baldylox",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "muse",
    title: "MUSE",
    category: "Engineering",
    discipline: "Inspiration app",
    status: "App Store · Jan 1st",
    description:
      "Where all my inspo lives. Save it from the web, the Chrome extension, or your phone and actually find it again. Hits the App Store Jan 1st.",
    tools: ["React", "TypeScript", "Chrome extension", "iOS", "Supabase"],
    notes: [
      {
        title: "Why i made it",
        text: "My references were all over the place. Screenshots, saved posts, random tabs. MUSE puts the web app, the Chrome extension, and the iOS app in one spot so nothing gets lost.",
      },
      {
        title: "App Store Jan 1st",
        text: "The iOS app drops January 1st, synced live with Supabase.",
      },
    ],
  },
  {
    slug: "function",
    title: "Function",
    category: "Startups",
    discipline: "Eventbrite alternative · Toronto, Ontario",
    status: "Live · whatspoppin.events",
    liveUrl: "https://www.whatspoppin.events",
    description:
      "I'm a founding member of Function (whatspoppin.events). It's an Eventbrite alternative out of Toronto, Ontario.",
    tools: ["Startup", "Toronto", "Live Web App", "Events"],
    notes: [
      {
        title: "Why we're building it",
        text: "Eventbrite feels clunky and old. We want finding a party, a pop-up, or anything good happening in Toronto to be easy, and hosting one to be even easier.",
      },
      {
        title: "Live now",
        text: "Go check it out at whatspoppin.events.",
      },
    ],
  },
  {
    slug: "guufy-jumps",
    title: "Guufy Jumps",
    category: "Engineering",
    discipline: "Arcade game on yuunme.com",
    status: "Live on yuunme.com",
    liveUrl: "https://yuunme.com/pages/lookbook?view=arcade",
    description:
      "guufy_jumps.exe. A little arcade game i built right into my brand's website, yuunme.com.",
    tools: ["Canvas Game", "Yuunme", "JavaScript", "Cloudflare Workers"],
    notes: [
      {
        title: "Why put a game on a store",
        text: "Store pages are boring. On yuunme.com you can play Guufy Jumps, fight for the monthly high score, and get 10% off if you make it to 467 m.",
      },
    ],
  },
  {
    slug: "vexxed",
    title: "Vexxed",
    category: "Music",
    discipline: "Song i made · 30s snippet",
    status: "Vexxed.wav · Preview",
    audioSrc: asset("/media/vexxed-30s.m4a"),
    description: "A song i made called Vexxed. This is the first 30 seconds.",
    tools: ["Music Production", "Audio", "30s Snippet"],
    notes: [
      {
        title: "First 30 seconds",
        text: "Hit play up top. Straight out of the session.",
      },
    ],
  },
  {
    slug: "tokyo-popup-video",
    title: "Tokyo Pop-up × Login.jp",
    category: "Art direction",
    discipline: "Pop-up recap film · Shibuya",
    status: "With Login.jp · @yuunme.calm",
    liveUrl: "https://www.instagram.com/yuunme.calm/reel/DYLqVQnJQ_M/",
    instagramEmbedUrl: "https://www.instagram.com/reel/DYLqVQnJQ_M/embed/",
    images: [
      {
        src: asset("/media/tokyo-popup-reel-thumb.jpg"),
        alt: "Yuunme Tokyo pop-up recap film with Login.jp at Ten Cups Shibuya",
        caption: "Shibuya, Tokyo · Ten Cups · curated with Login.jp",
      },
    ],
    description:
      "We took Yuunme to Tokyo. This is the recap from our pop-up at Ten Cups in Shibuya, put together with Login.jp.",
    tools: ["Yuunme", "Login.jp", "Shibuya Pop-up", "Video"],
    notes: [
      {
        title: "Working with Login.jp",
        text: "Teamed up with Login.jp to host it at Ten Cups. Clothes, a photobooth, and live DJs.",
      },
      {
        title: "luv yuu japan",
        text: "Posted on @yuunme.calm after we sold out in Tokyo.",
      },
    ],
  },
  {
    slug: "yuunme-tokyo",
    title: "Yuunme / Tokyo",
    category: "Art direction",
    discipline: "Poster",
    status: "April 29, 2026",
    description:
      "The poster i made for our Tokyo pop-up at Ten Cups in Shibuya.",
    tools: ["Graphic design", "Event poster", "Yuunme"],
    images: [tokyo],
    notes: [
      {
        title: "Shibuya pop-up",
        text: "April 29, 2026. Clothes, a photobooth, and live DJs.",
      },
    ],
  },
  {
    slug: "airkeys",
    title: "AirKeys",
    category: "Engineering",
    discipline: "Gesture piano",
    status: "Creative tech",
    description:
      "Play piano in the air. A webcam tracks your hands, turns them into notes, and drives TouchDesigner visuals while you play.",
    tools: ["Computer vision", "Hand tracking", "TouchDesigner"],
    notes: [
      {
        title: "No keyboard needed",
        text: "AirKeys watches your fingers through a webcam and turns every move into a note.",
      },
      {
        title: "TouchDesigner link",
        text: "Wired into TouchDesigner so the visuals move with the music.",
      },
    ],
  },
  {
    slug: "bonbon",
    title: "BonBon",
    category: "Engineering",
    discipline: "Multi-agent NBA AI",
    status: "For all my sports bettors",
    description:
      "For all my sports bettors. AI agents argue every NBA matchup out before BonBon makes a pick.",
    tools: ["Multi-agent AI", "Debate", "NBA analytics"],
    notes: [
      {
        title: "Let them argue",
        text: "One prompt gives you one opinion. BonBon has a few agents go back and forth on stats, matchups, and lines until something holds up.",
      },
    ],
  },
  {
    slug: "yuunme-vancouver",
    title: "Yuunme / Vancouver",
    category: "Art direction",
    discipline: "Poster",
    status: "August 15 to 16",
    description:
      "The poster for our two-day Yuunme × Baldylox pop-up in Vancouver.",
    tools: ["Graphic design", "Event poster", "Yuunme"],
    images: [vancouver],
    notes: [
      {
        title: "Two days in Vancouver",
        text: "Day 1 in North Vancouver, Day 2 on East Pender St.",
      },
    ],
  },
  {
    slug: "market-daemon",
    title: "Market Daemon",
    category: "Engineering",
    discipline: "Market monitor",
    status: "Paper trading",
    description: "A bot that watches the market 24/7 and paper trades my strategies so i don't have to stare at charts.",
    tools: ["Python", "Market APIs", "Paper trading"],
    notes: [
      {
        title: "Always on",
        text: "It never stops watching. Every trade is simulated, so i can test ideas without putting real money on the line.",
      },
    ],
  },
  {
    slug: "yuunme",
    title: "Yuunme",
    category: "Art direction",
    discipline: "Clothing brand",
    status: "yuunme.com",
    liveUrl: "https://yuunme.com",
    description:
      "My streetwear brand. Clothes, posters, pop-ups in Tokyo and Vancouver, and a game on the website because why not.",
    tools: ["Clothing", "Posters", "Pop-ups"],
    images: [tokyo, vancouver],
    notes: [
      {
        title: "Tokyo and Vancouver",
        text: "Two pop-ups down. More drops and events coming.",
      },
    ],
  },
];

export const INDEX_PROJECTS = CASE_STUDIES.filter((project) => project.slug !== "yuunme");
export const getCaseStudy = (slug: string) => CASE_STUDIES.find((project) => project.slug === slug);
