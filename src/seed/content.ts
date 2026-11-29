// SEED CONTENT — loaded into the database once by `npm run seed`.
// After that, everything is edited in the admin at /admin.
// Services and About text come from the client brief; posts, gallery and numbers are examples.

export type Tone = "navy" | "leaf" | "gold" | "ocean";

export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string[];
  icon: string; // lucide icon name, mapped in components/icons.tsx
  tone: Tone;
  pillar: "protect" | "empower" | "advocate";
};

export const pillars = [
  {
    id: "protect",
    title: "Protect",
    text: "Safe spaces, counselling and legal support for survivors of abuse and violence.",
    tone: "navy" as Tone,
  },
  {
    id: "empower",
    title: "Empower",
    text: "Mentoring, skills and livelihood support so women and young people can thrive.",
    tone: "leaf" as Tone,
  },
  {
    id: "advocate",
    title: "Advocate",
    text: "Awareness of human and environmental rights, the rule of law and civic space.",
    tone: "gold" as Tone,
  },
] as const;

export const services: Service[] = [
  {
    slug: "safe-space",
    title: "Safe space",
    short: "A confidential, welcoming place to talk, rest and be heard — without judgement.",
    body: [
      "Our safe space gives women, girls and young people a private place to talk with trained staff, get information and plan next steps at their own pace.",
      "Everything you share stays confidential. You decide what happens next.",
    ],
    icon: "HeartHandshake",
    tone: "navy",
    pillar: "protect",
  },
  {
    slug: "psychosocial-support",
    title: "Psychosocial support",
    short: "One-to-one and group support that helps people recover, reconnect and rebuild.",
    body: [
      "We provide structured psychosocial support for individuals and groups affected by violence, displacement and loss.",
      "Sessions focus on safety, coping skills and rebuilding connection with family and community.",
    ],
    icon: "HandHeart",
    tone: "leaf",
    pillar: "protect",
  },
  {
    slug: "mental-health-counselling",
    title: "Mental health & trauma counselling",
    short: "Professional counselling for trauma, anxiety and the after-effects of abuse.",
    body: [
      "Our counsellors offer trauma-informed sessions for survivors and their families, and refer to specialist care where needed.",
    ],
    icon: "Brain",
    tone: "ocean",
    pillar: "protect",
  },
  {
    slug: "legal-representation",
    title: "Legal representation",
    short: "Legal advice and representation so survivors can pursue justice safely.",
    body: [
      "We connect survivors to legal advice and representation, accompany them through reporting, and follow cases through the courts.",
    ],
    icon: "Scale",
    tone: "navy",
    pillar: "protect",
  },
  {
    slug: "sgbv-response",
    title: "Sexual & gender-based violence",
    short: "Prevention, sensitisation and survivor-centred response to SGBV.",
    body: [
      "We run community sensitisation on sexual and gender-based violence, train first responders, and support survivors from first contact through recovery.",
    ],
    icon: "ShieldCheck",
    tone: "gold",
    pillar: "protect",
  },
  {
    slug: "mentoring",
    title: "Mentoring & coaching",
    short: "Mentoring for girls, youth and underserved young people to learn, lead and grow.",
    body: [
      "Our mentoring programmes pair girls and young people with role models, and build confidence, leadership and the right to education.",
    ],
    icon: "Sprout",
    tone: "leaf",
    pillar: "empower",
  },
  {
    slug: "empowerment-livelihood",
    title: "Empowerment & livelihood",
    short: "Skills, start-up support and economic opportunity for women and youth.",
    body: [
      "We help women and young people gain vocational and business skills, access start-up support, and build sustainable livelihoods.",
    ],
    icon: "TrendingUp",
    tone: "gold",
    pillar: "empower",
  },
  {
    slug: "human-rights-sensitisation",
    title: "Human rights sensitisation",
    short: "Community education on human rights and the rights of women and children.",
    body: [
      "We run workshops, radio programmes and school outreach so communities know their rights and where to get help.",
    ],
    icon: "Megaphone",
    tone: "ocean",
    pillar: "advocate",
  },
  {
    slug: "environmental-rights",
    title: "Environmental rights education",
    short: "Awareness of environmental rights and their link to health and livelihoods.",
    body: [
      "We help communities understand environmental rights, climate impacts, and how to take part in decisions that affect their land and health.",
    ],
    icon: "Leaf",
    tone: "leaf",
    pillar: "advocate",
  },
  {
    slug: "rule-of-law",
    title: "Rule of law & civic space",
    short: "Advocacy for the rule of law and a safe, open civic space.",
    body: [
      "We advocate for accountable institutions, respect for the rule of law, and protection of the civic space where citizens can speak and organise.",
    ],
    icon: "Landmark",
    tone: "navy",
    pillar: "advocate",
  },
];

// Placeholder numbers — confirm real figures with the client before launch.
export const stats = [
  { value: 10, suffix: "+", label: "Years serving communities", note: "Since 2015" },
  { value: 2500, suffix: "+", label: "Women & girls supported", note: "Placeholder" },
  { value: 120, suffix: "+", label: "Survivors given legal support", note: "Placeholder" },
  { value: 40, suffix: "", label: "Communities reached", note: "Placeholder" },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "News" | "Story" | "Event" | "Press";
  date: string; // ISO
  readMins: number;
  tone: Tone;
  hasVideo?: boolean;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "16-days-of-activism-2026",
    title: "16 Days of Activism: walking with survivors across the FCT",
    excerpt:
      "From Mabushi to Kubwa, volunteers and community leaders joined us to say no to gender-based violence.",
    category: "Event",
    date: "2026-11-25",
    readMins: 4,
    tone: "gold",
    hasVideo: true,
    body: [
      "This year's 16 Days of Activism opened with a community walk through Abuja, led by survivors, students and local leaders.",
      "Over the next two weeks our team will run school talks, market outreach and a radio call-in programme on recognising and reporting abuse.",
      "Every activity points to the same message: help is available, it is confidential, and no one should face violence alone.",
    ],
  },
  {
    slug: "amaka-mentoring-story",
    title: "“I found my voice again” — Amaka’s mentoring journey",
    excerpt:
      "After leaving school at 15, Amaka joined our girls’ mentoring circle. Today she is preparing for university.",
    category: "Story",
    date: "2026-10-14",
    readMins: 5,
    tone: "leaf",
    body: [
      "Names and details in this story have been changed to protect privacy.",
      "When Amaka first came to our safe space she barely spoke. Weekly mentoring sessions gave her a place to ask questions and set goals.",
      "With support from her mentor she re-enrolled in school and is now preparing for her exams.",
    ],
  },
  {
    slug: "legal-clinic-launch",
    title: "Free legal clinic now open every Thursday",
    excerpt:
      "Survivors and families can now meet a lawyer at our Mabushi office for free, confidential advice.",
    category: "News",
    date: "2026-09-02",
    readMins: 2,
    tone: "navy",
    body: [
      "Our legal clinic offers free, confidential advice to survivors of violence and their families every Thursday from 10am to 3pm.",
      "No appointment is needed, but you can call or WhatsApp ahead to book a private time.",
    ],
  },
  {
    slug: "women-livelihood-cohort",
    title: "30 women complete our livelihood and business skills programme",
    excerpt:
      "Graduates received start-up kits for tailoring, catering and hair-dressing businesses.",
    category: "News",
    date: "2026-07-19",
    readMins: 3,
    tone: "gold",
    body: [
      "Thirty women graduated from our twelve-week livelihood programme, covering bookkeeping, marketing and vocational skills.",
      "Each graduate received a start-up kit and will be followed up by a mentor for six months.",
    ],
  },
  {
    slug: "environmental-rights-schools",
    title: "Taking environmental rights education into secondary schools",
    excerpt:
      "Students in five schools are learning how climate and environment connect to health and livelihoods.",
    category: "Story",
    date: "2026-05-08",
    readMins: 4,
    tone: "leaf",
    hasVideo: true,
    body: [
      "Our environmental rights club now runs in five secondary schools, with students leading tree-planting and clean-up projects.",
    ],
  },
  {
    slug: "civic-space-roundtable",
    title: "Roundtable on rule of law and civic space in Nigeria",
    excerpt:
      "Civil society, lawyers and media met in Abuja to discuss protecting the space for citizens to speak.",
    category: "Press",
    date: "2026-03-21",
    readMins: 3,
    tone: "ocean",
    body: [
      "Asikem hosted a roundtable bringing together civil society organisations, legal practitioners and journalists.",
      "Participants agreed a set of recommendations on protecting freedom of expression and assembly.",
    ],
  },
];

// Homepage hero slideshow. Drop real photos into /public/hero/ and set `src`.
// Best: landscape, at least 2400px wide, subject on the right half (text sits on the left).
export const heroSlides: { src?: string; caption: string; tone: Tone }[] = [
  { caption: "Girls’ mentoring circle", tone: "gold" },
  { caption: "Community walk, 16 Days of Activism", tone: "leaf" },
  { caption: "Safe space session, Mabushi", tone: "ocean" },
  { caption: "Livelihood programme graduation", tone: "navy" },
];

export type MediaItem = {
  id: string;
  type: "photo" | "video";
  caption: string;
  album: string;
  tone: Tone;
  span?: "tall" | "wide";
};

export const media: MediaItem[] = [
  { id: "m1", type: "photo", caption: "Community walk, 16 Days of Activism", album: "Advocacy", tone: "gold", span: "tall" },
  { id: "m2", type: "video", caption: "Why safe spaces matter — 2 min", album: "Safe space", tone: "navy" },
  { id: "m3", type: "photo", caption: "Girls’ mentoring circle", album: "Mentoring", tone: "leaf" },
  { id: "m4", type: "photo", caption: "Livelihood programme graduation", album: "Empowerment", tone: "gold", span: "wide" },
  { id: "m5", type: "photo", caption: "Legal clinic volunteers", album: "Legal support", tone: "ocean" },
  { id: "m6", type: "video", caption: "Students plant trees in Kubwa", album: "Environment", tone: "leaf", span: "tall" },
  { id: "m7", type: "photo", caption: "Civic space roundtable", album: "Advocacy", tone: "navy" },
  { id: "m8", type: "photo", caption: "School outreach on rights", album: "Advocacy", tone: "ocean" },
  { id: "m9", type: "photo", caption: "Tailoring start-up kits", album: "Empowerment", tone: "gold" },
];

export const team = [
  { name: "Team member", role: "Executive director", tone: "leaf" as Tone },
  { name: "Team member", role: "Programme lead", tone: "gold" as Tone },
  { name: "Team member", role: "Legal officer", tone: "navy" as Tone },
  { name: "Team member", role: "Psychosocial counsellor", tone: "ocean" as Tone },
];

export const milestones = [
  { year: "2015", text: "Asikem Development Initiatives is founded in Abuja." },
  { year: "2017", text: "First girls’ mentoring circle and school outreach programme." },
  { year: "2019", text: "Safe space and psychosocial support services open." },
  { year: "2022", text: "Legal representation for survivors and advocacy on civic space." },
  { year: "2026", text: "Livelihood programme and environmental rights clubs expand." },
];


export const about = {
  lead: "Asikem Development Initiative is a Nigerian based non-governmental organisation established in 2015 with the aim of advancing the human rights, rights of women, children and the vulnerable groups, youth empowerment, and creating awareness around environmental and economic developments.",
  story: [
    "The Initiative also aims to advance the right to education, mentoring and coaching for girls, youths and underserved populations, and advocates for safeguarding the rule of law and civic space.",
    "Our approach recognises that barriers affecting women and young persons are often interconnected with societal inhibition, and sometimes cultural. Interventions to promote the wellbeing of women and girls, young persons and youths require a holistic approach — safe space, access to information, participation, a safe environment in which they can live and thrive without inhibitions, legal support, and safeguarding from exploitation and abuse.",
  ],
  mission: "To protect, empower and advocate for women, children, youth and vulnerable groups so they can live safely and with dignity.",
  vision: "A Nigeria where every woman and young person is safe, heard and free to reach their full potential.",
  focus: "Human rights, SGBV response, youth empowerment, environmental rights, and the rule of law.",
  values: [
    { title: "Dignity", text: "Everyone we serve is treated with respect, privacy and care." },
    { title: "Safety first", text: "Survivor-centred and trauma-informed in everything we do." },
    { title: "Participation", text: "Women and young people shape the programmes built for them." },
    { title: "Accountability", text: "We stand for the rule of law and transparent institutions." },
  ],
};

export const gifts = [
  { amount: "₦10,000", text: "Provides transport and refreshments for a survivor's counselling visit." },
  { amount: "₦25,000", text: "Funds a month of mentoring materials for a girls' circle." },
  { amount: "₦50,000", text: "Contributes to legal filing costs for a survivor's case." },
  { amount: "₦150,000", text: "Helps provide a start-up kit for a woman in our livelihood programme." },
];
