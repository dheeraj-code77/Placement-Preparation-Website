"use client"

import { useState } from "react"
import { ArrowLeft, Check, ListChecks, Minus, RotateCcw, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ReviewQuestion, SubmitResult } from "@/lib/types"
import { cn } from "@/lib/utils"
import { DifficultyChip } from "./ui-bits"

interface Props {
  result: SubmitResult
  moduleTitle: string
  programmeName: string
  onRetake: () => void
  onBackToModules: () => void
}

const BAND_STYLES: Record<string, string> = {
  Outstanding: "border-teal/30 bg-teal/10 text-teal",
  Strong: "border-cobalt/30 bg-cobalt/10 text-cobalt",
  Developing: "border-ochre/30 bg-ochre/10 text-ochre",
  "Needs practice": "border-coral/30 bg-coral/10 text-coral",
}

export function ResultsView({
  result,
  moduleTitle,
  programmeName,
  onRetake,
  onBackToModules,
}: Props) {
  const [reviewOpen, setReviewOpen] = useState(false)
  const pct = Math.round(result.percentage)
  const bandStyle = BAND_STYLES[result.band] ?? BAND_STYLES["Developing"]

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <header className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-teal">Result</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {moduleTitle}
        </h1>
        <p className="mt-1.5 text-sm text-ink-soft">
          {programmeName} · Attempt #{result.attemptId}
        </p>
      </header>

      <section
        aria-label="Score summary"
        className="mt-8 rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-[0_1px_2px_rgba(35,40,56,0.04),0_12px_32px_-16px_rgba(35,40,56,0.10)] backdrop-blur-xl sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <div>
            <span className="font-display text-6xl font-medium leading-none tracking-tight text-ink tabular-nums">
              {pct}%
            </span>
            <p className="mt-2.5 text-sm font-medium text-ink-soft">
              Score {result.correct} / {result.total}
            </p>
          </div>
          <div className="max-w-sm">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider",
                bandStyle
              )}
            >
              {result.band}
            </span>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{result.summary}</p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile label="Total questions" value={result.total} />
          <StatTile label="Correct" value={result.correct} tone="teal" />
          <StatTile label="Incorrect" value={result.incorrect} tone="coral" />
          <StatTile label="Unanswered" value={result.unanswered} tone="muted" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={onRetake}
            className="h-12 w-full rounded-2xl px-6 text-[15px] font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99] sm:w-auto sm:min-w-[188px]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Retake Quiz
          </Button>
          <Button
            variant="outline"
            onClick={() => setReviewOpen((v) => !v)}
            aria-expanded={reviewOpen}
            className="h-12 w-full rounded-2xl border-ink/20 bg-secondary/90 px-6 text-[15px] font-semibold text-ink shadow-xs transition-all hover:bg-secondary active:scale-[0.99] sm:w-auto sm:min-w-[188px]"
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            {reviewOpen ? "Hide Answer Review" : "Review Answers"}
          </Button>
        </div>
        <Button
          variant="ghost"
          onClick={onBackToModules}
          className="mx-auto mt-3 h-10 rounded-xl px-4 text-sm font-medium text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Modules
        </Button>
      </section>

      {reviewOpen && (
        <section aria-label="Answer review" className="mt-6 space-y-4">
          <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
            Answer Review
          </h2>
          <div className="max-h-[38rem] space-y-4 overflow-y-auto pr-1 scroll-slim sm:max-h-none sm:overflow-visible sm:pr-0">
            {result.review.map((q, i) => (
              <ReviewCard key={q.id} question={q} index={i} />
            ))}
          </div>
          <p className="pt-1 text-center text-xs text-ink-soft">
            {result.review.length} questions · correct answers are marked in teal
          </p>
        </section>
      )}
    </div>
  )
}

function StatTile({
  label,
  value,
  tone = "ink",
}: {
  label: string
  value: number
  tone?: "ink" | "teal" | "coral" | "muted"
}) {
  const tones = {
    ink: { box: "border-ink/10 bg-white/70", value: "text-ink", label: "text-ink-soft" },
    teal: { box: "border-teal/25 bg-teal/5", value: "text-teal", label: "text-teal/80" },
    coral: { box: "border-coral/25 bg-coral/5", value: "text-coral", label: "text-coral/80" },
    muted: { box: "border-ink/10 bg-ink/5", value: "text-ink-soft", label: "text-ink-soft/80" },
  } as const
  const t = tones[tone]
  return (
    <div className={cn("rounded-2xl border p-4", t.box)}>
      <p className={cn("font-display text-2xl font-medium tabular-nums", t.value)}>{value}</p>
      <p className={cn("mt-1 text-xs", t.label)}>{label}</p>
    </div>
  )
}

function ReviewCard({ question: q, index }: { question: ReviewQuestion; index: number }) {
  const status = q.isCorrect ? "correct" : q.selectedOption === null ? "unanswered" : "incorrect"
  return (
    <article className="rounded-3xl border border-ink/10 bg-white/70 p-5 backdrop-blur-xl sm:p-6">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-cobalt">Q{index + 1}</span>
          <DifficultyChip difficulty={q.difficulty} />
        </div>
        <StatusChip status={status} />
      </header>

      <p className="mt-3 whitespace-pre-line text-[15px] font-medium leading-relaxed text-ink">
        {q.text}
      </p>

      <div className="mt-4 space-y-2.5">
        {q.options.map((option) => {
          const isCorrect = option.index === q.correctOption
          const isPicked = q.selectedOption === option.index
          return (
            <div
              key={option.index}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-3.5 text-sm leading-relaxed",
                isCorrect
                  ? "border-teal/40 bg-teal/5"
                  : isPicked
                    ? "border-coral/40 bg-coral/5"
                    : "border-ink/10 bg-white/70"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold",
                  isCorrect
                    ? "bg-teal text-white"
                    : isPicked
                      ? "bg-coral text-white"
                      : "bg-ink/5 text-ink-soft"
                )}
              >
                {isCorrect ? (
                  <Check className="h-3.5 w-3.5" />
                ) : isPicked ? (
                  <X className="h-3.5 w-3.5" />
                ) : (
                  String.fromCharCode(65 + option.index)
                )}
              </span>
              <span className="flex-1 text-ink">{option.text}</span>
              {isCorrect && (
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-teal">
                  Correct answer
                </span>
              )}
              {isPicked && !isCorrect && (
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-coral">
                  Your answer
                </span>
              )}
            </div>
          )
        })}
      </div>

      {q.selectedOption === null && (
        <p className="mt-3 text-xs font-medium text-ink-soft">
          You did not answer this question.
        </p>
      )}

      <div className="mt-4 rounded-r-2xl border-l-[3px] border-teal bg-teal/5 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">Explanation</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink">{q.explanation}</p>
      </div>
    </article>
  )
}

function StatusChip({ status }: { status: "correct" | "incorrect" | "unanswered" }) {
  if (status === "correct") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-[11px] font-semibold text-teal">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        Correct
      </span>
    )
  }
  if (status === "incorrect") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-[11px] font-semibold text-coral">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
        Incorrect
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ink/5 px-3 py-1 text-[11px] font-semibold text-ink-soft">
      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      Unanswered
    </span>
  )
}
