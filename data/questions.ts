export type TraitKey = "explorer" | "observer" | "builder";

export type AnswerOption = {
  id: string;
  label: string;
  description: string;
  trait: TraitKey;
};

export type Question = {
  id: string;
  text: string;
  options: AnswerOption[];
};

export const questions: Question[] = [
  {
    id: "q1",
    text: "When you start something new, what feels most natural to you?",
    options: [
      { id: "q1a", label: "Jump in and figure it out", description: "Learn by doing and exploring", trait: "explorer" },
      { id: "q1b", label: "Observe first, move when clear", description: "Take in info before acting", trait: "observer" },
      { id: "q1c", label: "Look for practical examples", description: "Prefer clear steps and real cases", trait: "builder" }
    ]
  },
  {
    id: "q2",
    text: "What keeps you engaged while learning?",
    options: [
      { id: "q2a", label: "Ideas and patterns", description: "Connecting big concepts", trait: "explorer" },
      { id: "q2b", label: "Emotional support", description: "Value guidance and care", trait: "observer" },
      { id: "q2c", label: "Practical use", description: "Want hands-on tools", trait: "builder" }
    ]
  },
  {
    id: "q3",
    text: "In group settings, you tend to…",
    options: [
      { id: "q3a", label: "Share ideas early", description: "Bring energy and creativity", trait: "explorer" },
      { id: "q3b", label: "Listen first", description: "Thoughtful and reflective", trait: "observer" },
      { id: "q3c", label: "Keep things on track", description: "Organize and structure", trait: "builder" }
    ]
  },
  {
    id: "q4",
    text: "What matters more in decisions?",
    options: [
      { id: "q4a", label: "Possibilities and meaning", description: "Think about the future vision", trait: "explorer" },
      { id: "q4b", label: "Impact on people", description: "Consider relationships and values", trait: "observer" },
      { id: "q4c", label: "Efficiency and results", description: "Focus on logic and outcomes", trait: "builder" }
    ]
  },
  {
    id: "q5",
    text: "How do you prefer to organize tasks?",
    options: [
      { id: "q5a", label: "Based on curiosity", description: "Follow motivation", trait: "explorer" },
      { id: "q5b", label: "Follow long-term alignment", description: "Think before doing", trait: "observer" },
      { id: "q5c", label: "Structured and planned", description: "Use steps and checklists", trait: "builder" }
    ]
  },
  {
    id: "q6",
    text: "When facing a challenge, your first step is to…",
    options: [
      { id: "q6a", label: "Experiment quickly", description: "Learn through action", trait: "explorer" },
      { id: "q6b", label: "Discuss with someone", description: "Seek guidance and reflection", trait: "observer" },
      { id: "q6c", label: "Break into steps", description: "Plan and execute progressively", trait: "builder" }
    ]
  },
  {
    id: "q7",
    text: "Which best describes your work style?",
    options: [
      { id: "q7a", label: "Explore creative angles", description: "Love open-ended exploration", trait: "explorer" },
      { id: "q7b", label: "Support and guide people", description: "Value connection", trait: "observer" },
      { id: "q7c", label: "Solve concrete problems", description: "Practical step-by-step work", trait: "builder" }
    ]
  },
  {
    id: "q8",
    text: "Your ideal learning path involves…",
    options: [
      { id: "q8a", label: "Experimenting with new projects", description: "Variety and creativity", trait: "explorer" },
      { id: "q8b", label: "Deep reflection and understanding", description: "Focus and thoughtfulness", trait: "observer" },
      { id: "q8c", label: "Hands-on skill building", description: "Practical application", trait: "builder" }
    ]
  }
];
