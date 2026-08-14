export const SITE = {
  name: "Taye Bhaskar",
  role: "Product Designer / Bengaluru - India",
  tagline: "Designing products so intuitive, users feel smarter than they actually are.",
  phone: "+91 9957996992",
  email: "skarxdesigns@gmail.com",
  linkedin: "https://www.linkedin.com/in/bhaskar-taye-9328011b3",
  instagram: "https://www.instagram.com/skar.ye",
  songTitle: "Imagine",
  songArtist: "John Lenon",
  songSrc: "/music/imagine.mp3",
} as const;

export const BEST_WORK = [
  {
    id: "oneassure",
    title: "OneAssure Partner Portal",
    description: "Designing an Employee Benefits app @OneAssure.",
    thumb: "/images/bestwork-thumb.png",
    mockup: "/images/oneassure-portal.png",
    mockupId: "mock-1" as const,
  },
  {
    id: "bizassure",
    title: "BizAssure Employee Benefits App",
    description: "Designing an Employee Benefits app @OneAssure.",
    thumb: "/images/bestwork-thumb.png",
    mockup: "/images/mockup-phones.png",
    mockupId: "mock-2" as const,
  },
] as const;

export const OTHER_WORK = [
  { id: "other-1", title: "Jitter Animation", image: "/images/iphone15-mock.png" },
  { id: "other-2", title: "Personal Project", image: "/images/iphone15-mock.png" },
  { id: "other-3", title: "Jitter Animation", image: "/images/iphone15-mock.png" },
  { id: "other-4", title: "Jitter Animation", image: "/images/iphone15-mock.png" },
] as const;

export const EDUCATION = [
  "IIT Guwahati 2024 - M.Tech, Electronics Engineering",
  "Tezpur Univeristy 2021 - B.Tech, Electronics Engineering",
] as const;

export const ABOUT_QUOTE =
  'Professional overthinker. Product designer by choice. I ask "Why?" a little too often, move buttons by 4 pixels, and believe the best interfaces are the ones you never have to think about.';
