"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { questions } from "../../data/questions";
import { goals } from "../../data/goals";
import { stageOptions } from "../../data/stage";
import { scoreQuiz, type AnswerMap } from "../../utils/score";

const TOTAL_STEPS = questions.length + 2; // 8 personality + 2 follow-ups

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [goal, setGoal] = useState<string | null>(null);
  const [stage, setStage] = useState<string | null>(null);

  const currentQuestion = step < questions.length ? questions[step] : null;

  const progressPercent = useMemo(() => {
    return Math.round(((step + 1) / TOTAL_STEPS) * 100);
  }, [step]);

  function handlePersonalityAnswer(trait: "explorer" | "observer" | "builder") {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: trait,
    }));
  }

  function handleNext() {
    const isLastStep = step === TOTAL_STEPS - 1;

    if (step < questions.length && !answers[questions[step].id]) return;
    if (step === questions.length && !goal) return;
    if (step === questions.length + 1 && !stage) return;

    if (isLastStep) {
      const result = scoreQuiz(answers);
      const params = new URLSearchParams();

      params.set("personaId", result.personaId);
      params.set("explorerScore", String(result.explorerScore));
      params.set("observerScore", String(result.observerScore));
      params.set("builderScore", String(result.builderScore));
      params.set("totalAnswers", String(result.totalAnswers));
      params.set("goal", goal || "");
      params.set("stage", stage || "");

      router.push(`/quiz/results?${params.toString()}`);
    } else {
      setStep((prev) => prev + 1);
    }
  }

  function handleBack() {
    if (step === 0) return;
    setStep((prev) => prev - 1);
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 shadow-xl px-6 py-6">

        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ElevateAI Onboarding
            </div>
            <h1 className="text-xl font-semibold text-white mt-2">
              Quick Onboarding Quiz
            </h1>
            <p className="text-xs text-slate-400">
              Answer a few steps so we can personalize your journey.
            </p>
          </div>
          <span className="text-xs text-slate-500">
            Step {step + 1} of {TOTAL_STEPS}
          </span>
        </div>

        {/* Progress */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Progress</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Personality Questions */}
        {step < questions.length && currentQuestion && (
          <>
            <div className="mb-4 text-white font-semibold">{currentQuestion.text}</div>
            <div className="flex flex-col gap-2">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handlePersonalityAnswer(option.trait)}
                  className={`rounded-xl px-4 py-2 border text-left text-sm transition ${
                    answers[currentQuestion.id] === option.trait
                      ? "border-emerald-400 bg-emerald-400/10"
                      : "border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="text-slate-50">{option.label}</span>
                    {answers[currentQuestion.id] === option.trait && (
                      <span className="text-xs text-emerald-300">Selected</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{option.description}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Career Goal Screen */}
        {step === questions.length && (
          <>
            <div className="mb-4 text-white font-semibold">What is your main goal right now?</div>
            <div className="flex flex-col gap-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={`rounded-md px-4 py-2 border text-left text-sm ${
                    goal === g.id
                      ? "border-emerald-400 bg-emerald-400/10"
                      : "border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Current Stage Screen */}
        {step === questions.length + 1 && (
          <>
            <div className="mb-4 text-white font-semibold">What best describes your current stage?</div>
            <div className="flex flex-col gap-2">
              {stageOptions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStage(s.id)}
                  className={`rounded-md px-4 py-2 border text-left text-sm ${
                    stage === s.id
                      ? "border-emerald-400 bg-emerald-400/10"
                      : "border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Controls */}
        <div className="flex justify-between mt-6">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className={`px-4 py-2 rounded-full border text-xs ${
              step === 0
                ? "border-slate-800 text-slate-600 cursor-not-allowed"
                : "border-slate-700 text-white hover:bg-slate-800"
            }`}
          >
            ← Back
          </button>
          <button
            onClick={handleNext}
            disabled={
              (step < questions.length && !answers[questions[step].id]) ||
              (step === questions.length && !goal) ||
              (step === questions.length + 1 && !stage)
            }
            className={`px-4 py-2 rounded-full text-xs font-semibold ${
              step < TOTAL_STEPS - 1
                ? "bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950"
                : "bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950"
            }`}
          >
            {step === TOTAL_STEPS - 1 ? "Finish →" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
