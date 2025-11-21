export type AnswerMap = Record<string, "explorer" | "observer" | "builder">;

export function scoreQuiz(answers: AnswerMap) {
  let explorerScore = 0;
  let observerScore = 0;
  let builderScore = 0;
  let totalAnswers = 0;

  Object.values(answers).forEach((trait) => {
    if (trait === "explorer") explorerScore++;
    if (trait === "observer") observerScore++;
    if (trait === "builder") builderScore++;
    totalAnswers++;
  });

  const scores = [
    { type: "explorer", value: explorerScore },
    { type: "observer", value: observerScore },
    { type: "builder", value: builderScore },
  ];

  const top = scores.reduce((a, b) => (a.value > b.value ? a : b));

  return {
    personaId: top.type,
    explorerScore,
    observerScore,
    builderScore,
    totalAnswers,
  };
}
