import React from "react";
import Link from "next/link";
import { getPersonaById } from "../../../data/personas";
import { goals } from "../../../data/goals";
import { stageOptions } from "../../../data/stage";

// FIX: Now it's an async function and searchParams is awaited.
export default async function QuizResultsPage(
  { searchParams }: { searchParams: Promise<Record<string, string>> }
) {
  const params = await searchParams; // <<< THIS is the key fix

  const personaId = params.personaId || null;
  const explorerScore = Number(params.explorerScore || "0");
  const observerScore = Number(params.observerScore || "0");
  const builderScore = Number(params.builderScore || "0");
  const totalAnswers = Number(params.totalAnswers || "0");
  const goal = params.goal || "";
  const stage = params.stage || "";

  const persona = getPersonaById(personaId);
  const hasValidPersona = Boolean(persona);

  const goalLabel = goals.find(g => g.id === goal)?.label || "Not selected";
  const stageLabel = stageOptions.find(s => s.id === stage)?.label || "Not selected";

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 shadow-xl px-6 py-6 sm:px-8 sm:py-7">

        {!hasValidPersona && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-4">
            <div className="text-sm font-semibold text-slate-50 mb-2">
              No results found
            </div>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg hover:brightness-105"
            >
              Start quiz →
            </Link>
          </div>
        )}

        {hasValidPersona && persona && (
          <>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-5 mb-5">
              <div className="text-lg font-semibold text-slate-50">{persona.title}</div>
              <div className="mt-1 text-xs text-slate-300">{persona.subtitle}</div>
              <p className="mt-3 text-xs text-slate-400">{persona.description}</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-5 mb-5">
              <div className="text-xs font-semibold uppercase text-slate-500 mb-3">
                Your Scores
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between"><span>Explorer</span><span>{explorerScore}</span></div>
                <div className="flex justify-between"><span>Observer</span><span>{observerScore}</span></div>
                <div className="flex justify-between"><span>Builder</span><span>{builderScore}</span></div>
                <div className="flex justify-between border-t border-slate-800 pt-2">
                  <span>Total answered</span><span>{totalAnswers}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-5">
              <div className="text-xs font-semibold uppercase text-slate-500 mb-3">
                Your Context
              </div>
              <div className="space-y-1 text-xs text-slate-300">
                <p><strong>Goal:</strong> {goalLabel}</p>
                <p><strong>Current Stage:</strong> {stageLabel}</p>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                This helps tailor future program suggestions.
              </p>
            </div>

            <div className="mt-6 flex justify-between">
              <Link
                href="/quiz"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-900"
              >
                Retake Quiz
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg hover:brightness-105"
              >
                Continue →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
