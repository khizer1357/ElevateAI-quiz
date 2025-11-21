export type PersonaId = "explorer" | "observer" | "builder";

export type Persona = {
  id: PersonaId;
  title: string;
  subtitle: string;
  traits: string[];
  description: string;
  recommendedCategories: string[];
};

export const personas: Persona[] = [
  {
    id: "explorer",
    title: "Explorer",
    subtitle: "Curious, creative, and energized by new ideas and experiences.",
    traits: ["Big picture thinker", "Curious", "Initiator"],
    description:
      "You are drawn to new ideas, creative projects, and open-ended questions. You enjoy exploring possibilities, testing new directions, and learning through hands-on experimentation. You naturally bring fresh energy into teams and help others imagine what’s possible.",
    recommendedCategories: [
      "Innovation and entrepreneurship programs",
      "Creative technology and UX design",
      "Product development tracks",
      "Interdisciplinary and flexible degree options",
      "Project-based learning environments"
    ]
  },
  {
    id: "observer",
    title: "Observer",
    subtitle: "Thoughtful, reflective, and motivated by insight and understanding.",
    traits: ["Reflective", "Empathetic", "Steady"],
    description:
      "You notice patterns, reflect deeply, and care about how people think and feel. You bring emotional awareness, patience, and thoughtful guidance into group settings. You thrive in paths where listening, understanding, and long-term development are key.",
    recommendedCategories: [
      "Psychology, counseling, and human services",
      "Education and coaching",
      "Public health and community work",
      "Communication and storytelling",
      "Leadership and people-focused programs"
    ]
  },
  {
    id: "builder",
    title: "Builder",
    subtitle: "Structured, practical, and energized by making systems work.",
    traits: ["Analytical", "Hands-on", "Reliable"],
    description:
      "You like solving concrete problems, building systems, and creating stable structures. You enjoy step-by-step progress, measurable results, and improving tools or processes. You thrive in fields where you can engineer solutions others depend on.",
    recommendedCategories: [
      "Computer science and software engineering",
      "Data analytics, AI, and machine learning programs",
      "Engineering and applied sciences",
      "Business operations and systems design",
      "Technical and professional certificate programs"
    ]
  }
];

export function getPersonaById(id: string | null | undefined): Persona | null {
  if (!id) return null;
  return personas.find(p => p.id === id) ?? null;
}
