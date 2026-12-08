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
    tagline: "Visual inspiration app across web and iOS. App Store Jan 1st.",
    category: "Product",
    status: "APP STORE JAN 1ST",
    year: "2026",
    featured: true,
    summary:
      "An app for saving and organizing visual inspo across web, Chrome extension, and iOS. Syncs in real time with Supabase and drops on the App Store Jan 1st.",
    architecture: [
      "React and TypeScript web app for quick tagging and moodboards",
      "Chrome extension to clip images and links straight from the browser",
      "Native iOS companion synced through Supabase, launching Jan 1st",
    ],
    stack: ["React", "TypeScript", "Chrome Extension", "iOS", "Supabase"],
    diagramType: "muse",
  },
  {
    id: "function",
    index: "02",
    title: "Function",
    tagline: "Eventbrite alternative startup I’m a founding member of in Toronto, Ontario.",
    category: "Product",
    status: "LIVE · TORONTO, ON",
    year: "2026",
    featured: true,
    summary:
      "Founding member of Function (whatspoppin.events), an Eventbrite alternative startup in Toronto, Ontario built to make finding and hosting local events way less painful.",
    architecture: [
      "Live web platform at whatspoppin.events for Toronto events and pop-ups",
      "Built for organizers, promoters, and people looking for what’s actually happening",
    ],
    stack: ["Startup", "Toronto", "Web Platform", "Events"],
    diagramType: "muse",
    href: "https://www.whatspoppin.events",
  },
  {
    id: "guufy-jumps",
    index: "03",
    title: "Guufy Jumps",
    tagline: "Playable arcade game living right on yuunme.com.",
    category: "Creative Tech",
    status: "LIVE ON YUUNME.COM",
    year: "2026",
    featured: true,
    summary:
      "A jumping game I built straight into my clothing brand website (yuunme.com). Hit 467 m to unlock a discount code, or top the monthly leaderboard for a free piece.",
    architecture: [
      "Custom HTML5 Canvas game running directly on yuunme.com/pages/lookbook?view=arcade",
      "Live monthly leaderboard backed by Cloudflare Workers",
    ],
    stack: ["Canvas Game", "Yuunme", "JavaScript", "Workers"],
    diagramType: "airkeys",
    href: "https://yuunme.com/pages/lookbook?view=arcade",
  },
  {
    id: "tokyo-popup-video",
    index: "04",
    title: "Tokyo Pop-up × Login.jp",
    tagline: "Recap video from our Shibuya pop-up with Login.jp on @yuunme.calm.",
    category: "Creative Tech",
    status: "SHIBUYA · LOGIN.JP",
    year: "2026",
    featured: true,
    summary:
      "Recap video from our Yuunme Tokyo pop-up at Ten Cups in Shibuya, curated with Login.jp.",
    architecture: [
      "Hosted at Ten Cups in Shibuya with Login.jp",
      "Clothes drop, photobooth, and live DJs",
    ],
    stack: ["Yuunme", "Login.jp", "Tokyo Pop-up", "Video"],
    diagramType: "muse",
    href: "https://www.instagram.com/yuunme.calm/reel/DYLqVQnJQ_M/",
  },
  {
    id: "vexxed",
    index: "04",
    title: "Vexxed",
    tagline: "First 30 second snippet of a song I made.",
    category: "Music",
    status: "30S SNIPPET",
    year: "2026",
    summary: "First 30 seconds of a song I made called Vexxed. Play it right here.",
    architecture: [
      "30 second preview bounce (Vexxed.wav)",
      "Playable right in the browser with a scrubbable waveform",
    ],
    stack: ["Music", "Audio", "Vexxed.wav"],
    diagramType: "airkeys",
  },
  {
    id: "airkeys",
    index: "05",
    title: "AirKeys",
    tagline: "Camera hand-tracked virtual piano wired into TouchDesigner.",
    category: "Creative Tech",
    status: "SHIPPED",
    year: "2025",
    summary:
      "A gesture piano that reads your hands through a webcam so you can play notes in mid-air and drive TouchDesigner visuals at the same time.",
    architecture: [
      "Real-time computer vision mapping 21 hand landmarks to piano keys",
      "Finger motion and pinch tracking for expressive audio triggers",
      "TouchDesigner bridge for live audio-reactive visuals",
    ],
    stack: ["Machine Learning", "Computer Vision", "Python", "TouchDesigner", "Audio"],
    diagramType: "airkeys",
  },
  {
    id: "bonbon",
    index: "06",
    title: "BonBon",
    tagline: "For all my sports bettors. Multi-agent NBA debate AI.",
    category: "AI & Systems",
    status: "SHIPPED",
    year: "2025",
    summary:
      "For all my sports bettors. Instead of trusting one LLM answer, BonBon makes multiple AI agents argue both sides of NBA matchups and odds before picking a side.",
    architecture: [
      "Multi-agent debate setup pitting bull, bear, and stats agents against each other",
      "Scores confidence against live sportsbook lines",
      "Tracks post-game results to calibrate edge over time",
    ],
    stack: ["Multi-Agent AI", "LLMs", "Python", "Sports Analytics", "Finance"],
    diagramType: "bonbon",
  },
  {
    id: "market-daemon",
    index: "07",
    title: "Market Daemon",
    tagline: "24/7 market watcher and paper trading bot.",
    category: "AI & Systems",
    status: "ACTIVE",
    year: "2025",
    summary:
      "An always-on Python daemon that watches live market data around the clock, checks strategy signals, and logs simulated paper trades.",
    architecture: [
      "Continuous market data ingestion with auto-reconnect",
      "Modular signal checks separated from position sizing",
      "Automated paper trade log tracking PnL and drawdown",
    ],
    stack: ["Python", "Trading", "Market APIs", "Async"],
    diagramType: "daemon",
  },
  {
    id: "cmput-404",
    index: "08",
    title: "CMPUT 404 Wiki",
    tagline: "Django wiki app with markdown, emojis, and social features.",
    category: "Product",
    status: "SHIPPED",
    year: "2025",
    summary:
      "A full-stack Django wiki built for CMPUT 404 with a live markdown editor, custom emoji picker, and social features.",
    architecture: [
      "Markdown editor with clean rendering and inline emoji picker",
      "Django relational models for revisions, profiles, and social feeds",
    ],
    stack: ["Django", "Python", "Markdown", "SQL", "Web"],
    diagramType: "wiki",
  },
  {
    id: "treehacks-2027",
    index: "09",
    title: "TreeHacks 2027",
    tagline: "Stanford hackathon. AI and full-stack build coming up.",
    category: "AI & Systems",
    status: "INCOMING",
    year: "2027",
    summary: "Upcoming 36-hour hackathon at Stanford building something fun with AI and full-stack.",
    architecture: [
      "Shipping an AI and full-stack prototype from scratch in 36 hours",
    ],
    stack: ["AI", "Full-Stack", "Stanford Hackathon"],
    diagramType: "treehacks",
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
    role: "Incoming Intern (Infrastructure & AI)",
    organization: "MNP",
    detail: "Infrastructure audit work, Power BI pipelines, and AI agents.",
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
