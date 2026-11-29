// SEED CONTENT — loaded into an empty database once by `npm run seed`.
// After that, everything is edited in the admin at /admin.
//
// Source: the client's brief ("Web page info.docx"). Only add text here that the client
// has supplied or confirmed — no invented stories, numbers, dates or programmes.
// News, gallery, team, impact numbers and donation amounts are left empty on purpose:
// the site hides those sections until the client adds real content.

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

const access = "To find out more, call or WhatsApp us, or visit our office in Mabushi, Abuja.";

// The ten services listed in the brief, in plain words drawn from the brief's About text.
export const services: Service[] = [
  {
    slug: "safe-space",
    title: "Safe space",
    short: "A safe space for women, girls and young people.",
    body: [
      "Safe space is at the heart of our approach: an environment in which women, girls and young people can live and thrive without inhibitions.",
      access,
    ],
    icon: "HeartHandshake",
    tone: "navy",
    pillar: "protect",
  },
  {
    slug: "psychosocial-support",
    title: "Psychosocial support",
    short: "Support for the wellbeing of women, girls and young people.",
    body: ["We provide psychosocial support to promote the wellbeing of women and girls, young persons and youths.", access],
    icon: "HandHeart",
    tone: "leaf",
    pillar: "protect",
  },
  {
    slug: "mental-health-counselling",
    title: "Mental health & trauma counselling",
    short: "Mental health and trauma counselling.",
    body: ["Mental health and trauma counselling is part of our holistic approach to the wellbeing of women and young people.", access],
    icon: "Brain",
    tone: "ocean",
    pillar: "protect",
  },
  {
    slug: "legal-representation",
    title: "Legal representation",
    short: "Legal support and representation.",
    body: ["Legal support is part of our holistic approach to safeguarding women and young people from exploitation and abuse.", access],
    icon: "Scale",
    tone: "navy",
    pillar: "protect",
  },
  {
    slug: "sgbv-response",
    title: "Sexual & gender-based violence",
    short: "Working against sexual and gender-based violence.",
    body: ["We work to safeguard women, girls and young people from exploitation and abuse, including sexual and gender-based violence.", access],
    icon: "ShieldCheck",
    tone: "gold",
    pillar: "protect",
  },
  {
    slug: "mentoring",
    title: "Mentoring & coaching",
    short: "Mentoring and coaching for girls, youths and underserved populations.",
    body: ["We work to advance the right to education, mentoring and coaching for girls, youths and underserved populations.", access],
    icon: "Sprout",
    tone: "leaf",
    pillar: "empower",
  },
  {
    slug: "empowerment-livelihood",
    title: "Empowerment & livelihood support",
    short: "Empowerment and livelihood support for women and young people.",
    body: ["Youth empowerment and livelihood support are central to our work with women and young people.", access],
    icon: "TrendingUp",
    tone: "gold",
    pillar: "empower",
  },
  {
    slug: "human-rights-sensitisation",
    title: "Human rights sensitisation",
    short: "Sensitisation on human rights and the rights of women, children and vulnerable groups.",
    body: ["We advance human rights and the rights of women, children and vulnerable groups through sensitisation.", access],
    icon: "Megaphone",
    tone: "ocean",
    pillar: "advocate",
  },
  {
    slug: "environmental-rights",
    title: "Environmental rights education",
    short: "Education and awareness on environmental rights.",
    body: ["We create awareness around environmental and economic developments, including environmental rights education.", access],
    icon: "Leaf",
    tone: "leaf",
    pillar: "advocate",
  },
  {
    slug: "rule-of-law",
    title: "Rule of law & civic space",
    short: "Advocacy for respect for the rule of law and civic space.",
    body: ["We advocate for respect for the rule of law and for safeguarding civic space.", access],
    icon: "Landmark",
    tone: "navy",
    pillar: "advocate",
  },
];

// About page — the client's own text, lightly copy-edited.
export const about = {
  lead: "Asikem Development Initiative is a Nigerian based non-governmental organisation established in 2015 with the aim of advancing the human rights, rights of women, children and the vulnerable groups, youth empowerment, and creating awareness around environmental and economic developments.",
  story: [
    "The Initiative also aims to advance the right to education, mentoring and coaching for girls, youths and underserved populations, and advocates for safeguarding the rule of law and civic space.",
    "Our approach recognises that barriers affecting women and young persons are often interconnected with societal inhibition, and sometimes cultural. Interventions to promote the wellbeing of women and girls, young persons and youths require a holistic approach — safe space, access to information, participation, a safe environment in which they can live and thrive without inhibitions, legal support, and safeguarding from exploitation and abuse.",
  ],
};
