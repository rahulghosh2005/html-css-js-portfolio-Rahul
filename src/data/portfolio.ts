import { asset } from "@/lib/asset";
export type ProjectCategory = "All" | "AI & Systems" | "Product" | "Creative Tech" | "Music";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  status: string;
  year: string;
  featured?: boolean;
  summary: string;
  architecture: string[];
  stack: string[];
  diagramType: "muse" | "airkeys" | "bonbon" | "daemon" | "wiki" | "treehacks";
  href?: string;
}

export interface VisualPlate {
  id: string;
  figure: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  medium: string;
  description: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  aspect: "portrait" | "square" | "cinema";
  dimensions: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  detail: string;
  tag: string;
}

export const SITE = {
  name: "Rahul Ghosh",
  monogram: "RG",
  established: "EST. 2005",
  locations: ["Edmonton", "Calgary", "Vancouver", "Toronto"],
  coordinates: "53.5461° N, 113.4938° W",
  email: "rahulghosh2005@gmail.com",
  github: "https://github.com/rahulghosh2005",
  linkedin: "https://www.linkedin.com/in/rahulghosh2005/",
  instagramHandle: "@withhrah",
  instagram: "https://www.instagram.com/withhrah/",
  yuunmeUrl: "https://yuunme.com",
  functionUrl: "https://www.whatspoppin.events",
  btrUrl: "https://www.instagram.com/withhrah/",
};

export const PROJECTS: Project[] = [
  {
    id: "muse",
    index: "01",
    title: "MUSE",
    tagline: "Where all my inspo lives. Web, Chrome, and iOS. App Store Jan 1st.",
    category: "Product",
    status: "APP STORE JAN 1ST",
    year: "2026",
    featured: true,
    summary:
      "I had screenshots and saved posts scattered everywhere and could never find anything again. So i built MUSE. Clip it from the browser, tag it, throw it on a moodboard, and it's on your phone too. Syncs live with Supabase and hits the App Store Jan 1st.",
    architecture: [
      "React + TypeScript web app for tagging and moodboards",
      "Chrome extension so you can grab images and links straight from the page",
      "iOS app that stays synced through Supabase, launching Jan 1st",
    ],
    stack: ["React", "TypeScript", "Chrome Extension", "iOS", "Supabase"],
    diagramType: "muse",
  },
  {
    id: "function",
    index: "02",
    title: "Function",
    tagline: "Eventbrite but actually good. Founding member, Toronto.",
    category: "Product",
    status: "LIVE · TORONTO, ON",
    year: "2026",
    featured: true,
    summary:
      "I'm a founding member of Function (whatspoppin.events), an Eventbrite alternative out of Toronto. Finding something to do on a Friday shouldn't be this hard, and hosting one shouldn't be either. That's the whole idea.",
    architecture: [
      "Live at whatspoppin.events for Toronto events, parties, and pop-ups",
      "Made for the people throwing the event and the people trying to find one",
    ],
    stack: ["Startup", "Toronto", "Web Platform", "Events"],
    diagramType: "muse",
    href: "https://www.whatspoppin.events",
  },
  {
    id: "guufy-jumps",
    index: "03",
    title: "Guufy Jumps",
    tagline: "A jumping game i hid inside my clothing brand's website.",
    category: "Creative Tech",
    status: "LIVE ON YUUNME.COM",
    year: "2026",
    featured: true,
    summary:
      "Store pages are boring so i put a game on mine. Guufy Jumps lives right on yuunme.com. Make it to 467 m and you unlock a discount code. Top the monthly leaderboard and you get a free piece.",
    architecture: [
      "HTML5 Canvas game running right on yuunme.com/pages/lookbook?view=arcade",
      "Monthly leaderboard running on Cloudflare Workers",
    ],
    stack: ["Canvas Game", "Yuunme", "JavaScript", "Workers"],
    diagramType: "airkeys",
    href: "https://yuunme.com/pages/lookbook?view=arcade",
  },
  {
    id: "tokyo-popup-video",
    index: "04",
    title: "Tokyo Pop-up × Login.jp",
    tagline: "We took Yuunme to Shibuya. Here's the recap.",
    category: "Creative Tech",
    status: "SHIBUYA · LOGIN.JP",
    year: "2026",
    featured: true,
    summary:
      "Yuunme's first pop-up in Tokyo, at Ten Cups in Shibuya with Login.jp. Clothes, a photobooth, live DJs, and a lot of good people. This is the recap.",
    architecture: [
      "Hosted at Ten Cups in Shibuya, put together with Login.jp",
      "Clothing drop, photobooth, and live DJs all night",
    ],
    stack: ["Yuunme", "Login.jp", "Tokyo Pop-up", "Video"],
    diagramType: "muse",
    href: "https://www.instagram.com/yuunme.calm/reel/DYLqVQnJQ_M/",
  },
  {
    id: "vexxed",
    index: "05",
    title: "Vexxed",
    tagline: "A song i made. Here's the first 30 seconds.",
    category: "Music",
    status: "30S SNIPPET",
    year: "2026",
    summary: "I make music too. This is the first 30 seconds of a track called Vexxed. Press play.",
    architecture: [
      "30 second preview bounce (Vexxed.wav)",
      "Plays right in the browser with a waveform you can scrub",
    ],
    stack: ["Music", "Audio", "Vexxed.wav"],
    diagramType: "airkeys",
  },
  {
    id: "airkeys",
    index: "06",
    title: "AirKeys",
    tagline: "Play piano in the air with just a webcam.",
    category: "Creative Tech",
    status: "SHIPPED",
    year: "2025",
    summary:
      "No keyboard, just your hands. AirKeys tracks your fingers through a webcam so you can play notes in mid-air, and it drives TouchDesigner visuals while you play.",
    architecture: [
      "Computer vision maps 21 hand landmarks to piano keys in real time",
      "Pinch and finger motion tracking to trigger notes",
      "Hooked into TouchDesigner for visuals that react to what you play",
    ],
    stack: ["Machine Learning", "Computer Vision", "Python", "TouchDesigner", "Audio"],
    diagramType: "airkeys",
  },
  {
    id: "bonbon",
    index: "07",
    title: "BonBon",
    tagline: "For all my sports bettors. AI agents that argue NBA picks.",
    category: "AI & Systems",
    status: "SHIPPED",
    year: "2025",
    summary:
      "For all my sports bettors. One AI answer is easy to trust and easy to be wrong. So BonBon makes a bunch of agents argue both sides of every NBA matchup against the odds before it picks.",
    architecture: [
      "Bull, bear, and stats agents debating each other",
      "Confidence checked against live sportsbook lines",
      "Tracks results after every game to see if the edge is real",
    ],
    stack: ["Multi-Agent AI", "LLMs", "Python", "Sports Analytics", "Finance"],
    diagramType: "bonbon",
  },
  {
    id: "market-daemon",
    index: "08",
    title: "Market Daemon",
    tagline: "A bot that watches the market so i don't have to.",
    category: "AI & Systems",
    status: "ACTIVE",
    year: "2025",
    summary:
      "I got tired of refreshing charts all day. Market Daemon is a Python bot that runs 24/7, watches live market data, checks my strategy signals, and paper trades them so i can see what works without risking real money.",
    architecture: [
      "Always-on market data feed that reconnects on its own",
      "Signal checks kept separate from position sizing",
      "Paper trade log tracking PnL and drawdown",
    ],
    stack: ["Python", "Trading", "Market APIs", "Async"],
    diagramType: "daemon",
  },
];

export const VISUAL_PLATES: VisualPlate[] = [
  {
    id: "yuunme-tokyo",
    figure: "FIG. 01",
    title: "Yuunme Tokyo Pop-up",
    subtitle: "YUUNME, LOGIN.JP, TENCUPS // SHIBUYA",
    location: "Shibuya-ku, Tokyo",
    date: "26.04.29",
    medium: "Event Poster",
    description:
      "Poster I made for Yuunme’s Shibuya pop-up at Ten Cups with clothes, a photobooth, and live DJs.",
    type: "image",
    src: asset("/media/yuunme-tokyo-popup.jpg"),
    aspect: "portrait",
    dimensions: "1440 × 1920 PX",
  },
  {
    id: "yuunme-vancouver",
    figure: "FIG. 02",
    title: "Yuunme Vancouver Pop-up",
    subtitle: "YUUNME × BALDYLOX · TWO-DAY POP-UP",
    location: "North Vancouver & Chinatown, BC",
    date: "26.08.15-16",
    medium: "Event Poster",
    description:
      "Poster for our two-day Yuunme × Baldylox pop-up across North Vancouver and East Pender St.",
    type: "image",
    src: asset("/media/yuunme-vancouver-popup.jpg"),
    aspect: "square",
    dimensions: "3000 × 3000 PX",
  },
  {
    id: "crt-animation",
    figure: "FIG. 03",
    title: "In-Flight Animation",
    subtitle: "SEATBACK CRT LOOP",
    location: "Digital Archive",
    date: "00:12 LOOP",
    medium: "Animation",
    description: "12-second glitch animation loop set inside airplane seatback screens.",
    type: "video",
    src: asset("/media/animation.mp4"),
    poster: asset("/media/animation-thumbnail.jpg"),
    aspect: "cinema",
    dimensions: "904 × 718 PX · MP4",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2026 to Present",
    role: "Founding Member",
    organization: "Function",
    detail:
      "Building Function (whatspoppin.events), an Eventbrite alternative startup based in Toronto, Ontario.",
    tag: "STARTUP",
  },
  {
    period: "2026 to Present",
    role: "Organizer",
    organization: "BTR",
    detail: "Organizing BTR, a rave event in Calgary, Alberta.",
    tag: "EVENTS",
  },
  {
    period: "Summer 2026",
    role: "Infrastructure & AI Intern",
    organization: "MNP",
    detail: "Spent the summer at MNP doing infrastructure audit work, building Power BI pipelines, and making AI agents.",
    tag: "AI / AUDIT",
  },
  {
    period: "2025 to Present",
    role: "Founder & Creative Director",
    organization: "Yuunme",
    detail:
      "My streetwear brand. Clothes, posters, Guufy Jumps on yuunme.com, and pop-ups in Tokyo and Vancouver.",
    tag: "BRAND",
  },
  {
    period: "Sept 2025 to Jan 2026",
    role: "Machine Learning Analyst",
    organization: "AMII",
    detail: "Applied machine learning work at the Alberta Machine Intelligence Institute.",
    tag: "ML",
  },
  {
    period: "Summer 2024",
    role: "Cyber Security Intern",
    organization: "University of Calgary",
    detail: "Security operations and defensive systems work.",
    tag: "SECURITY",
  },
];

export const CAMPUS_ROLES = [
  { role: "Marketing", org: "BTM Club (University of Alberta)" },
  { role: "Safety Operator", org: "UofA Power" },
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL"],
  },
  {
    group: "Frameworks & ML",
    items: ["React", "Next.js", "Django", "FastAPI", "Node.js", "TensorFlow"],
  },
  {
    group: "Tools",
    items: ["Figma", "Docker", "Git", "Power BI", "TouchDesigner", "Supabase"],
  },
];

export const INTERESTS = [
  "Algorithmic Trading",
  "Machine Learning",
  "Streetwear",
  "Sports Analytics",
  "Digital Art",
  "Music Production",
];
