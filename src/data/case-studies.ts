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
      "An app for saving visual inspo across web, a Chrome extension, and iOS. Launching on the App Store Jan 1st.",
    tools: ["React", "TypeScript", "Chrome extension", "iOS", "Supabase"],
    notes: [
      {
        title: "One spot for references",
        text: "MUSE connects a web workspace with a Chrome extension and an iOS app so you can clip things fast and actually find them again.",
      },
      {
        title: "App Store Jan 1st",
        text: "Shipping the iOS version on January 1st with real-time Supabase sync.",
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
      "I’m a founding member of Function (whatspoppin.events), an Eventbrite alternative startup in Toronto, Ontario.",
    tools: ["Startup", "Toronto", "Live Web App", "Events"],
    notes: [
      {
        title: "Why we’re building it",
        text: "Eventbrite feels clunky and dated. Function makes hosting and finding real Toronto events, pop-ups, and parties way smoother.",
      },
      {
        title: "Live now",
        text: "Check out the live platform at whatspoppin.events.",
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
      "guufy_jumps.exe is a playable arcade game I built directly onto my brand website yuunme.com.",
    tools: ["Canvas Game", "Yuunme", "JavaScript", "Cloudflare Workers"],
    notes: [
      {
        title: "Living on yuunme.com",
        text: "Instead of a boring store page, people can play Guufy Jumps right on yuunme.com, climb the monthly high scores, and unlock a 10% off code if they make it to 467 m.",
      },
    ],
  },
  {
    slug: "vexxed",
    title: "Vexxed",
    category: "Music",
    discipline: "Song I made · 30s snippet",
    status: "Vexxed.wav · Preview",
    audioSrc: asset("/media/vexxed-30s.m4a"),
    description: "First 30 second snippet of a song I made called Vexxed.",
    tools: ["Music Production", "Audio", "30s Snippet"],
    notes: [
      {
        title: "First 30 seconds",
        text: "Hit play above to hear the opening 30 seconds straight from the session.",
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
      "Recap video from our Yuunme Tokyo pop-up at Ten Cups in Shibuya. Worked with Login.jp to put together the space, clothes, and live DJs.",
    tools: ["Yuunme", "Login.jp", "Shibuya Pop-up", "Video"],
    notes: [
      {
        title: "Working with Login.jp",
        text: "Partnered with Login.jp in Shibuya to host the pop-up at Ten Cups with clothes, a photobooth, and live DJs.",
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
      "Poster I made for Yuunme’s Tokyo pop-up at Ten Cups in Shibuya.",
    tools: ["Graphic design", "Event poster", "Yuunme"],
    images: [tokyo],
    notes: [
      {
        title: "Shibuya pop-up",
        text: "Made for our Tokyo pop-up on April 29, 2026 with clothes, a photobooth, and live DJs.",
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
      "A camera-tracked gesture piano that connects hand movement, sound, and TouchDesigner.",
    tools: ["Computer vision", "Hand tracking", "TouchDesigner"],
    notes: [
      {
        title: "No hardware needed",
        text: "AirKeys watches your hands through a webcam and turns finger motion into piano notes.",
      },
      {
        title: "TouchDesigner link",
        text: "Hooked into TouchDesigner so the visuals react while you play.",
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
      "For all my sports bettors. A multi-agent NBA betting AI where agents debate each matchup before making a pick.",
    tools: ["Multi-agent AI", "Debate", "NBA analytics"],
    notes: [
      {
        title: "Agents arguing it out",
        text: "Instead of a single prompt, multiple agents challenge each other on stats, matchups, and lines.",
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
      "Poster for our two-day Yuunme × Baldylox pop-up in Vancouver.",
    tools: ["Graphic design", "Event poster", "Yuunme"],
    images: [vancouver],
    notes: [
      {
        title: "Two days in Vancouver",
        text: "North Vancouver on Day 1 and East Pender St on Day 2.",
      },
    ],
  },
  {
    slug: "market-daemon",
    title: "Market Daemon",
    category: "Engineering",
    discipline: "Market monitor",
    status: "Paper trading",
    description: "A 24/7 market monitor that tests strategies with paper trades.",
    tools: ["Python", "Market APIs", "Paper trading"],
    notes: [
      {
        title: "Always running",
        text: "Watches live feeds nonstop and logs simulated orders without risking real cash.",
      },
    ],
  },
  {
    slug: "cmput-404",
    title: "CMPUT 404 Wiki",
    category: "Engineering",
    discipline: "Social wiki",
    status: "Course project",
    description: "A Django wiki with markdown, an emoji picker, and social features.",
    tools: ["Django", "Markdown", "Emoji", "Social"],
    notes: [
      {
        title: "Wiki + social",
        text: "Built for CMPUT 404 combining markdown authoring with social interactions.",
      },
    ],
  },
  {
    slug: "treehacks-2027",
    title: "TreeHacks 2027",
    category: "Engineering",
    discipline: "Hackathon",
    status: "Incoming · 2027",
    description: "Heading to TreeHacks 2027 at Stanford. More soon.",
    tools: ["Hackathon"],
    notes: [
      {
        title: "Up next",
        text: "Will post the build here once it’s shipped.",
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
      "The streetwear brand I started. Clothes, Tokyo and Vancouver pop-ups, posters, and Guufy Jumps.",
    tools: ["Clothing", "Posters", "Pop-ups"],
    images: [tokyo, vancouver],
    notes: [
      {
        title: "Tokyo and Vancouver",
        text: "Two pop-ups so far, with more drops and events on the way.",
      },
    ],
  },
];

export const INDEX_PROJECTS = CASE_STUDIES.filter((project) => project.slug !== "yuunme");
export const getCaseStudy = (slug: string) => CASE_STUDIES.find((project) => project.slug === slug);
