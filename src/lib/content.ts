// Site copy and data, taken from the design export.

export const LINKS = {
  behance: "https://www.behance.net/batashawahid5",
  linkedin: "https://www.linkedin.com/in/tashdid-bin-wahid-07tb/",
  facebook: "https://www.facebook.com/tashdid.wahid",
  whatsapp: "https://wa.me/8801316986654",
  whatsappLabel: "WhatsApp +880 1316 986654",
  // The design left this as a placeholder. Replace it with the studio's real address.
  email: "mailto:hello@yourdomain.com",
};

export const NAV = [
  { href: "#work", label: "WORK" },
  { href: "#services", label: "SERVICES" },
  { href: "#portfolio", label: "PORTFOLIO" },
  { href: "#pricing", label: "PRICING" },
  { href: "#team", label: "TEAM" },
];

export const MARQUEE_ROWS = [
  ["Creative posters", "Informative reels", "UGC reels"],
  ["Video production", "Media management", "Content plans"],
];

export const SERVICES = [
  { name: "Creative posters", desc: "Scroll-stopping static posts and carousels, built on your brand system." },
  { name: "Media management", desc: "Scheduling, captions and page upkeep, so posting never slips." },
  { name: "Informative reels", desc: "Short explainers with motion graphics that teach and sell at once." },
  { name: "UGC reels", desc: "Creator-style videos that feel native to the feed and build trust." },
  { name: "Video production", desc: "Storyboard, shoot and edit: promos, event films and brand stories." },
  { name: "Content plans", desc: "A monthly calendar of what to post, when and why, agreed before we make anything." },
];

export const FOLDER_WORK = [
  { img: "/assets/bf24235be38bf1b93739c166aba87916.jpg", alt: "Progression Edu IELTS campaign poster", code: "Work 01", title: "Progression Edu", detail: "Social campaign poster" },
  { img: "/assets/b3761149729318dd7ee553aa4dd09fe8.png", alt: "Nyntax hiring poster for a QA and testing engineer", code: "Work 02", title: "Nyntax", detail: "Hiring poster" },
  { img: "/assets/67322ee66a0a62f8cf46d7988a9ed4d4.jpg", alt: "classtablet product poster", code: "Work 03", title: "classtablet", detail: "Product poster" },
  { img: "/assets/b89c12ee06009b2a9d6e78230f3683ef.jpg", alt: "Robotics reel thumbnail", code: "Work 04", title: "Robotics Reel", detail: "Reel · 9:16" },
];

export const VIDEOS: { kicker: string; title: string; cls: string; img?: string }[] = [
  { kicker: "Robotics", title: "Robotics Reel", cls: "g3", img: "/assets/b89c12ee06009b2a9d6e78230f3683ef.jpg" },
  { kicker: "Battery Low Interactive", title: "Launch Reel", cls: "g5" },
  { kicker: "Progression Edu", title: "20 Billion", cls: "g6", img: "/assets/58b372aaa93b08e4218b2f6402347f6c.jpg" },
  { kicker: "Endow Global Education", title: "Study Abroad", cls: "g2" },
  { kicker: "Oitijjer Haat", title: "Branding Bangladesh", cls: "g1" },
];

export const POSTERS = [
  { src: "/assets/47278e3197d6087376df1c0733f6dc8e.jpg", client: "Pikachu Creatives", alt: "Pikachu Creatives poster: We’re hiring clients, with a purple telephone handset" },
  { src: "/assets/bf24235be38bf1b93739c166aba87916.jpg", client: "Progression Edu", alt: "Progression Edu poster: Time is running out, want to get 9 band in IELTS?" },
  { src: "/assets/b2224f176005311d891bfd04cc777bf6.jpg", client: "Nyntax", alt: "Nyntax poster: We’re hiring a QA and testing engineer, with a retro computer showing a glitch screen" },
  { src: "/assets/67322ee66a0a62f8cf46d7988a9ed4d4.jpg", client: "classtablet", alt: "classtablet poster: an empty classroom chair with a question mark" },
  { src: "/assets/dc81aa5ecd8ca9aa79e333e5fc143307.jpg", client: "classtablet", alt: "classtablet poster: a blue rotary phone for tuition fee reminders" },
  { src: "/assets/624073b7fa3bdc200807f6ddc7747cae.jpg", client: "Progression Edu", alt: "Progression Edu poster: you already know English, now start speaking it" },
  { src: "/assets/ce8abd5f18afc5f45c0acb85d15d3837.jpg", client: "classtablet", alt: "classtablet poster: setup now free, a wallet full of notes" },
  { src: "/assets/d8465abeec32940e75984f557b76879f.jpg", client: "Progression Edu", alt: "Progression Edu poster: our Chinese demo class is now online" },
  { src: "/assets/04e9d9754d5d31055216643a947b20fe.jpg", client: "classtablet", alt: "classtablet poster: a teacher buried in paperwork at a chalkboard" },
  { src: "/assets/232060b4aa2583151c0080f9ea7da39d.jpg", client: "Progression Edu", alt: "Progression Edu poster: free demo class date changed to 30th October" },
];

export const RECENT = [
  { year: "2026", client: "SETHA", what: "“Journey of a year” photo-collage film", kind: "Video production" },
  { year: "2026", client: "Progression Edu", what: "Promo video and seminar recap reel", kind: "Reels" },
  { year: "2026", client: "Chocohut", what: "Founder’s “1000 days” vlog, re-edited", kind: "Video editing" },
  { year: "2026", client: "IUT Alumni Association", what: "Retro-style post and carousel series", kind: "Creative posters" },
  { year: "2026", client: "Spark Publications", what: "Page posters and post scheduling", kind: "Media management" },
];

export const STATS = [
  { n: "4", plus: true, label: "Years in design and video" },
  { n: "75", plus: true, label: "Clients served" },
  { n: "20", plus: true, label: "Videos delivered" },
  { n: "4", plus: false, label: "Countries we deliver to" },
];

export type Package = {
  name: string;
  sub: string;
  price: string;
  per: string;
  art: string;
  hot?: boolean;
  badge?: string;
  files: { name: string; meta: string }[];
  cta: { label: string; style: "ghost" | "orange" };
};

export const PACKAGES: Package[] = [
  {
    name: "Starter", sub: "A steady, polished presence", price: "৳30,000", per: "/ month", art: "art-starter",
    files: [
      { name: "10 creative posters", meta: "Design" },
      { name: "Page management", meta: "Monthly" },
      { name: "7 short videos", meta: "30 sec" },
    ],
    cta: { label: "Choose Starter", style: "ghost" },
  },
  {
    name: "Growth", sub: "Content plus reach, every month", price: "৳60,000", per: "/ month", art: "art-growth", hot: true, badge: "Most chosen",
    files: [
      { name: "12 creative posters", meta: "Design" },
      { name: "Page management", meta: "Monthly" },
      { name: "5 short videos", meta: "30 sec" },
      { name: "5 videos", meta: "60 sec" },
      { name: "Ad boosting budget", meta: "৳10,000 included" },
    ],
    cta: { label: "Choose Growth", style: "orange" },
  },
  {
    name: "Custom", sub: "Launches, campaigns, multi-brand teams", price: "Let’s talk", per: "", art: "art-custom",
    files: [
      { name: "Full video production", meta: "Film" },
      { name: "UGC reel campaigns", meta: "Reels" },
      { name: "Content plans", meta: "All channels" },
      { name: "Brand identity", meta: "Systems" },
    ],
    cta: { label: "Get a free quote", style: "ghost" },
  },
];

export type Member = {
  name: string;
  role: string;
  team: string;
  initials: string;
  photo?: string;
  photoPos?: string;
  exp: string;
  tags: string[];
  links: { label: string; href: string }[];
  strap: number;
  left: string;
  tone: string;
};

export const TEAM: Member[] = [
  {
    name: "Tashahud Bin Wahid Shafin", role: "Creative Director", team: "Pikachu Creatives", initials: "TW",
    photo: "/assets/73518ae5fb428ac5e46888b362eb4f6a.png", photoPos: "64% 50%", exp: "4 years of experience",
    tags: ["Creative direction", "Design", "Video"],
    links: [{ label: "LinkedIn", href: LINKS.linkedin }, { label: "Behance", href: LINKS.behance }],
    strap: 70, left: "calc(50% - 250px)", tone: "#FF6D29",
  },
  {
    name: "Farah Mahzabin", role: "Content Manager", team: "Pikachu Creatives · Content", initials: "FM",
    photo: "/assets/14334f98740b8a0fa84396522130d0f4.png", exp: "1 year of experience",
    tags: ["Content plans", "Page management"], links: [],
    strap: 96, left: "calc(50% + 40px)", tone: "#FF9A66",
  },
];

export const REVIEWS = [
  { av: "BL", dep: "Video", name: "Battery Low Interactive", role: "WebAR launch reel" },
  { av: "EG", dep: "Video", name: "Endow Global Education", role: "Study-abroad reel series" },
  { av: "OH", dep: "Video", name: "Oitijjer Haat", role: "Branding Bangladesh event film" },
  { av: "PE", dep: "Design", name: "Progression Edu", role: "Campaign poster and recap reel" },
  { av: "NY", dep: "Design", name: "Nyntax", role: "Hiring poster" },
  { av: "SP", dep: "Design", name: "Spark Publications", role: "HSC book launch posters" },
].map((r) => ({ ...r, text: `Paste ${r.name}’s review here, in their own words.` }));
