// Offline fallback: answers common questions straight from the resume data
// when the AI backend isn't configured or can't be reached.
import { profile, experience, education, projects, skills, publications, awards, certifications } from "../../data/profile";

const intents = [
  {
    keys: ["contact", "email", "reach", "hire", "hiring", "available", "connect", "linkedin"],
    answer: () =>
      `You can reach Chetan at **${profile.email}**, on [LinkedIn](${profile.linkedin}) or [GitHub](${profile.github}). He's open to research collaborations, internships and AI/ML engineering roles.`,
  },
  {
    keys: ["experience", "work", "job", "genpact", "career", "company", "dxc", "intern", "role"],
    answer: () =>
      "Chetan's experience:\n" + experience.map((e) => `- **${e.role}**, ${e.org} (${e.period})`).join("\n"),
  },
  {
    keys: ["education", "study", "degree", "university", "college", "master", "wyoming", "jain", "gpa", "cgpa", "school"],
    answer: () => "Education:\n" + education.map((e) => `- **${e.degree}**, ${e.school} (${e.period}). ${e.detail}`).join("\n"),
  },
  {
    keys: ["publication", "paper", "research", "publish", "journal", "doi"],
    answer: () =>
      "Chetan has published:\n" +
      publications.map((p) => `- **${p.title}** — ${p.venue}, ${p.year}. [DOI](https://doi.org/${p.doi})`).join("\n"),
  },
  {
    keys: ["award", "scholarship", "achievement", "assistantship", "honor", "fdp", "training", "certif"],
    answer: () =>
      "Awards & recognition:\n" +
      awards.map((a) => `- **${a.title}** — ${a.org} (${a.date})`).join("\n") +
      `\n\nCertifications: ${certifications.join(", ")}.`,
  },
  {
    keys: ["skill", "stack", "tech", "language", "framework", "tool", "python", "react", "know"],
    answer: () => "Chetan's toolkit:\n" + skills.map((s) => `- **${s.group}:** ${s.items.join(", ")}`).join("\n"),
  },
  {
    keys: ["project", "built", "build", "portfolio", "app", "attendance", "skin", "summar"],
    answer: (q) => {
      const hit = projects.find((p) => p.title.toLowerCase().split(/\W+/).some((w) => w.length > 4 && q.includes(w)));
      if (hit) return `**${hit.title}**\n\n${hit.description}\n\nTech: ${hit.tech.join(", ")}.`;
      return "Some of Chetan's projects:\n" + projects.slice(0, 6).map((p) => `- **${p.title}**: ${p.tech.slice(0, 3).join(", ")}`).join("\n");
    },
  },
  {
    keys: ["who", "about", "yourself", "summary", "introduce", "background", "chetan"],
    answer: () => profile.about.slice(0, 2).join("\n\n"),
  },
];

export function offlineAnswer(question) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.reduce((s, k) => s + (q.includes(k) ? 1 : 0), 0);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  if (best) return best.answer(q);
  if (/^(hi|hello|hey|namaste)\b/.test(q)) return `Hi! I can tell you about ${profile.shortName}'s experience, projects, research, skills or how to get in touch. What would you like to know?`;
  return `I'm not sure about that one. Try asking about ${profile.shortName}'s experience, projects, publications, skills or education, or email him at ${profile.email}.`;
}
