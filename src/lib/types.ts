export type Tone = "navy" | "leaf" | "gold" | "ocean";

export const pillars = [
  { id: "protect", title: "Protect", text: "Safe spaces, counselling and legal support for survivors of abuse and violence.", tone: "navy" as Tone },
  { id: "empower", title: "Empower", text: "Mentoring, skills and livelihood support so women and young people can thrive.", tone: "leaf" as Tone },
  { id: "advocate", title: "Advocate", text: "Awareness of human and environmental rights, the rule of law and civic space.", tone: "gold" as Tone },
] as const;
