// Facts the site repeats. Keep them here so the pages never disagree.
// Story count: GLOSSIN's leveled stories in the content database on 2026-12-03.

export const STORY_COUNT = 449;

export type Plan = {
  id: string;
  name: string;
  price: string;
  per?: string;
  summary: string;
  features: string[];
  highlight?: boolean;
};

// Plan prices (founder decision, 2026-12-03).
export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    summary: "Read together every day.",
    features: [
      "Leveled stories, each getting its ASL edition",
      "Your child's reading path: ABCs, Phonics, Sight Words, Fluency and Think",
      "The Owl guide, in sign and pictures",
      "Plain-words progress for grown-ups",
    ],
  },
  {
    id: "review",
    name: "Review",
    price: "$10",
    per: "month",
    summary: "A person reviews every reading.",
    features: [
      "Everything in Free",
      "A GLOSSIN teacher or tutor reviews each signed or read-aloud reading",
      "A video reply for your child, with captions",
      "A shareable summary for teachers or doctors",
    ],
    highlight: true,
  },
  {
    id: "live",
    name: "Review + Live",
    price: "$20",
    per: "month",
    summary: "Add live time with a GLOSSIN teacher or tutor.",
    features: [
      "Everything in Review",
      "A 30-minute pool of live sessions each month",
      "Book in short blocks; unused minutes expire monthly",
      "A grown-up is always present with children under 13",
    ],
  },
];

export type Role = { id: string; name: string; blurb: string; certifications: { label: string; points: number }[] };

// Creative talent roles (user, 2026-12-03). Point values are proposed until confirmed.
export const ROLES: Role[] = [
  {
    id: "storyteller",
    name: "ASL storyteller",
    blurb: "ASL interpreters and Deaf community members who sign our stories, from ten sentences to books of up to 100 pages.",
    certifications: [
      { label: "RID certification (NIC or CDI)", points: 20 },
      { label: "ASLTA or ASL teaching certification", points: 15 },
      { label: "Children's storytelling or performance credit", points: 10 },
      { label: "Deaf education or early-childhood experience", points: 10 },
    ],
  },
  {
    id: "illustrator",
    name: "Illustrator",
    blurb: "Book pages, covers and website art.",
    certifications: [
      { label: "Degree or certificate in illustration or art", points: 10 },
      { label: "Published children's book credit", points: 15 },
      { label: "Accessibility training (for example WCAG)", points: 5 },
      { label: "Worked with Deaf or disabled creators", points: 5 },
    ],
  },
  {
    id: "designer",
    name: "Creative designer",
    blurb: "Brand, marketing and partnership campaigns.",
    certifications: [
      { label: "Degree or certificate in marketing or design", points: 10 },
      { label: "Nonprofit or education campaign experience", points: 10 },
      { label: "Accessibility training (for example WCAG)", points: 5 },
      { label: "ASL skills", points: 10 },
    ],
  },
  {
    id: "game",
    name: "Game developer or designer",
    blurb: "Custom assets and reading games.",
    certifications: [
      { label: "Unity or Unreal certification", points: 10 },
      { label: "Shipped a children's game", points: 15 },
      { label: "Accessibility training for games", points: 10 },
      { label: "ASL skills", points: 10 },
    ],
  },
  {
    id: "animator",
    name: "Animator",
    blurb: "Bring the books to life, always keeping the signer clear.",
    certifications: [
      { label: "Degree or certificate in animation", points: 10 },
      { label: "Animated a children's book or series", points: 15 },
      { label: "Sign language animation or motion-capture work", points: 15 },
      { label: "ASL skills", points: 10 },
    ],
  },
];

export const STORY_LENGTHS = [
  { id: "short", label: "Up to 10 sentences" },
  { id: "picture", label: "Picture books (up to 30 pages)" },
  { id: "long", label: "Longer books (up to 100 pages)" },
] as const;

export const PRODUCTION_STEPS = [
  ["Rights", "Text, illustration, translation and video rights are recorded separately and confirmed."],
  ["Gloss", "The story is planned sign by sign: the signs, the fingerspelling, the facial expressions and the pauses."],
  ["Script", "A signing script for each page, written for its audience."],
  ["Record", "A Deaf storyteller records with a teleprompter, or uploads video."],
  ["Captions", "Timed captions that work in any video player."],
  ["Voice-over", "Optional, for hearing families: a human narrator, or an AI draft a person approves."],
  ["Deaf review", "Reviewers watch the script and video side by side and leave timestamped notes."],
  ["Approval", "Our Deaf experts approve the edition."],
  ["Publish", "It goes live, credited to the author, publisher and storyteller."],
] as const;

// Google Forms (founder decision, 2026-12-03: "simple Google Forms for now").
// Paste each form's share link (https://forms.gle/... or https://docs.google.com/forms/...).
// While a link is empty, its button says the form opens soon.
export const GOOGLE_FORMS = {
  creatorApplication: "",
  contact: "",
  // Revive Learning (founder, 2026-12-04): booklet orders and the free reading evaluation.
  bookletOrder: "",
  readingEvaluation: "",
} as const;

// Forms filled in on the site itself (2026-12-04). Each is a Google Apps Script web app URL
// (https://script.google.com/macros/s/.../exec) that adds a row to GLOSSIN's Google Sheet and emails the
// team; setup in docs/TALENT_SIGNUPS.md. While empty, the page falls back to GOOGLE_FORMS.
export const FORM_ENDPOINTS = {
  creatorApplication: "",
} as const;

// Signed videos for the signing overlay, GLOSSIN tech for every digital book and page.
// Fill src (MP4), captions (WebVTT) and poster (still) as each is recorded;
// an empty src shows a labelled stand-in, never someone else's video.
export type SignedVideo = { src: string; captions: string; poster: string; caption: string };

export const SIGNED_VIDEOS = {
  welcome: { src: "", captions: "", poster: "", caption: "Welcome to GLOSSIN. Every book signed. Every child reading." },
  families: { src: "", captions: "", poster: "", caption: "Here's how GLOSSIN works for your family." },
  publishers: { src: "", captions: "", poster: "", caption: "Let's give your books an ASL edition." },
  create: { src: "", captions: "", poster: "", caption: "Join us as a storyteller, artist or maker." },
  captureDays: { src: "", captions: "", poster: "", caption: "Help us build an open ASL resource." },
  about: { src: "", captions: "", poster: "", caption: "Here's why we built GLOSSIN." },
  /** Plays full-screen, softly blurred, behind the home page headline. */
  hero: { src: "", captions: "", poster: "", caption: "A GLOSSIN story, signed in ASL." },
  /** The sample page: Greg Swims, page 1. */
  sample: { src: "", captions: "", poster: "", caption: "Greg swims in the pool." },
} satisfies Record<string, SignedVideo>;

// Covers shown on the home page's story shelf and in the tour (files in public/stories/).
export const SHOWCASE_STORIES = [
  { slug: "k-greg-swims", title: "Greg Swims", level: "Kindergarten" },
  { slug: "k-atlas-the-dog", title: "Atlas the Dog", level: "Kindergarten" },
  { slug: "g1-apple-picking", title: "Apple Picking", level: "Grade 1" },
  { slug: "k-i-love-to-play", title: "I Love to Play", level: "Kindergarten" },
  { slug: "g1p-the-owl-at-night", title: "The Owl at Night", level: "Grade 1" },
  { slug: "k-my-hats", title: "My Hats", level: "Kindergarten" },
  { slug: "g1-candy-maker", title: "Candy Maker", level: "Grade 1" },
  { slug: "k-play-the-drum", title: "Play the Drum", level: "Kindergarten" },
  { slug: "k-he-helps", title: "He Helps", level: "Kindergarten" },
  { slug: "g1-claire-and-grandma", title: "Claire and Grandma", level: "Grade 1" },
  { slug: "k-the-car-race", title: "The Car Race", level: "Kindergarten" },
  { slug: "k-i-fly", title: "I Fly", level: "Kindergarten" },
  { slug: "g1p-at-the-beach", title: "At the Beach", level: "Grade 1" },
  { slug: "k-eva-likes", title: "Eva Likes", level: "Kindergarten" },
] as const;

// Story pictures that drift behind the home page headline until the signed hero video is recorded.
export const HERO_ART = ["k-greg-swims-p1", "k-greg-swims-p2", "k-greg-swims-p3", "k-greg-swims-p4"] as const;

// "Read, hear, or sign one page": Greg Swims, page 1, four ways in.
// Spanish is for grown-ups only (coaching copy), never a translated story.
export const SAMPLE_PAGE = {
  story: "Greg Swims",
  level: "Kindergarten",
  image: "k-greg-swims-p1",
  line: "Greg swims in the pool.",
  grownUps: {
    title: "Para los adultos",
    steps: [
      "Lean juntos. Señale cada palabra mientras su hijo lee.",
      "Miren el dibujo. Pregunte: ¿Dónde nada Greg?",
      "Vean la historia en ASL y copien juntos la seña de NADAR.",
    ],
    english: "For grown-ups, in Spanish: read together and point to each word, look at the picture and ask where Greg swims, then watch it in ASL and copy the sign for SWIM together.",
  },
} as const;
