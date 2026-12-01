"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Loader2 } from "lucide-react"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { apiGet, apiPost } from "@/lib/api"
import type { QuizResponse, SubmitResult } from "@/lib/types"
import { cn } from "@/lib/utils"
import { DifficultyChip, ErrorCard } from "./ui-bits"

interface Props {
  moduleSlug: string
  onExit: () => void
  onComplete: (result: SubmitResult, programmeName: string) => void
}

const POSITION_LETTERS = ["A", "B", "C", "D"]

export function QuizView({ moduleSlug, onExit, onComplete }: Props) {
  const [fetchKey, setFetchKey] = useState(0)
  const [phase, setPhase] = useState<"loading" | "error" | "active">("loading")
  const [quiz, setQuiz] = useState<QuizResponse | null>(null)
  const [errorMsg, setErrorMsg] = useState("")
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [current, setCurrent] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false)
  const [confirmExitOpen, setConfirmExitOpen] = useState(false)
  const submittedRef = useRef(false)
  const autoFiredRef = useRef(false)

  // Fetch a fresh attempt (questions and option order are shuffled server-side).
  useEffect(() => {
    let cancelled = false
    submittedRef.current = false
    autoFiredRef.current = false
    apiGet<QuizResponse>(`/api/quiz?module=${encodeURIComponent(moduleSlug)}`)
      .then((data) => {
        if (cancelled) return
        setQuiz(data)
        setAnswers({})
        setCurrent(0)
        setSecondsLeft(data.durationSeconds)
        setPhase("active")
      })
      .catch((error) => {
        if (cancelled) return
        setErrorMsg(error instanceof Error ? error.message : "Failed to load the quiz.")
        setPhase("error")
      })
    return () => {
      cancelled = true
    }
  }, [moduleSlug, fetchKey])

  const submit = useCallback(async () => {
    if (!quiz || submittedRef.current || submitting) return
    submittedRef.current = true
    setSubmitting(true)
    try {
      const payload = {
        module: quiz.module.slug,
        answers: quiz.questions.map((q) => ({
          questionId: q.id,
          selectedOption: answers[q.id] !== undefined ? answers[q.id] : null,
        })),
      }
      const result = await apiPost<SubmitResult>("/api/quiz/submit", payload)
      onComplete(result, quiz.programme.name)
    } catch (error) {
      submittedRef.current = false
      setSubmitting(false)
      toast.error("Submission failed", {
        description:
          (error instanceof Error ? error.message : "Unknown error") +
          " Your selected answers are preserved - try submitting again.",
      })
    }
  }, [quiz, answers, submitting, onComplete])

  // Countdown timer.
  useEffect(() => {
    if (phase !== "active" || submitting) return
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [phase, submitting])

  // Auto-submit (once) when the countdown reaches zero.
  useEffect(() => {
    if (phase !== "active" || !quiz || secondsLeft !== 0 || autoFiredRef.current) return
    autoFiredRef.current = true
    const id = setTimeout(() => {
      if (submittedRef.current) return
      toast.info("Time is up - your attempt was submitted automatically.")
      void submit()
    }, 0)
    return () => clearTimeout(id)
  }, [phase, quiz, secondsLeft, submit])

  // Arrow-key navigation between questions.
  useEffect(() => {
    if (phase !== "active") return
    const handler = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return
      }
      const total = quiz?.questions.length ?? 1
      if (event.key === "ArrowRight") {
        setCurrent((c) => Math.min(c + 1, total - 1))
      } else if (event.key === "ArrowLeft") {
        setCurrent((c) => Math.max(c - 1, 0))
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [phase, quiz])

  const total = quiz?.questions.length ?? 0
  const answeredCount = Object.keys(answers).length
  const unanswered = Math.max(total - answeredCount, 0)
  const question = quiz?.questions[current]
  const isLast = current === total - 1
  const progress = total > 0 ? (answeredCount / total) * 100 : 0
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0")
  const ss = String(secondsLeft % 60).padStart(2, "0")
  const lowTime = secondsLeft > 0 && secondsLeft <= 60

  const selectAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }))
  }

  const requestSubmit = () => {
    if (unanswered > 0) {
      setConfirmSubmitOpen(true)
    } else {
      void submit()
    }
  }

  if (phase === "loading") {
    return (
      <div
        className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6"
        aria-busy="true"
        aria-label="Loading quiz"
      >
        <Skeleton className="h-40 rounded-3xl bg-ink/5" />
        <Skeleton className="mt-5 h-72 rounded-3xl bg-ink/5" />
        <Skeleton className="mt-5 h-20 rounded-3xl bg-ink/5" />
      </div>
    )
  }

  if (phase === "error" || !quiz || !question) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <ErrorCard
          title="Could not load this quiz"
          message={errorMsg || "The quiz could not be loaded."}
          onRetry={() => {
            setPhase("loading")
            setFetchKey((k) => k + 1)
          }}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      {/* Quiz header */}
      <div className="rounded-3xl border border-ink/10 bg-white/70 p-5 shadow-[0_1px_2px_rgba(35,40,56,0.04),0_12px_32px_-16px_rgba(35,40,56,0.10)] backdrop-blur-xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmExitOpen(true)}
              disabled={submitting}
              className="-ml-2 h-9 gap-1.5 rounded-xl px-2.5 text-sm text-ink-soft hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Exit quiz
            </Button>
            <h1 className="mt-2 truncate font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
              {quiz.module.title}
            </h1>
            <p className="mt-1 text-xs text-ink-soft">
              {quiz.programme.name} · {total} questions · Q{current + 1} of {total}
            </p>
          </div>
          <div
            role="timer"
            aria-label={`${mm} minutes ${ss} seconds remaining`}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium tabular-nums",
              lowTime
                ? "animate-pulse border-coral/30 bg-coral/5 text-coral"
                : "border-ink/10 bg-white/70 text-ink-soft"
            )}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            {mm}:{ss}
          </div>
        </div>
        <div className="mt-4">
          <Progress
            value={progress}
            className="h-1.5 bg-ink/10"
            aria-label={`${answeredCount} of ${total} questions answered`}
          />
          <div className="mt-2 flex items-center justify-between text-xs text-ink-soft">
            <span>
              Question {current + 1} of {total}
            </span>
            <span>
              {answeredCount} of {total} answered
            </span>
          </div>
        </div>
      </div>

      {/* Question card */}
      <section
        key={question.id}
        aria-label={`Question ${current + 1}`}
        className="mt-5 animate-in fade-in slide-in-from-bottom-1 rounded-3xl border border-ink/10 bg-white/70 p-5 shadow-[0_1px_2px_rgba(35,40,56,0.04),0_12px_32px_-16px_rgba(35,40,56,0.10)] backdrop-blur-xl duration-200 sm:p-7"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-bold tracking-tight text-cobalt">Q{current + 1}</span>
          <DifficultyChip difficulty={question.difficulty} />
        </div>
        <p className="mt-3 whitespace-pre-line text-base font-medium leading-relaxed text-ink sm:text-lg">
          {question.text}
        </p>

        <div
          className="mt-5 space-y-3"
          role="radiogroup"
          aria-label={`Answer options for question ${current + 1}`}
        >
          {question.options.map((option, position) => {
            const selected = answers[question.id] === option.index
            return (
              <button
                key={option.index}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={submitting}
                onClick={() => selectAnswer(question.id, option.index)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99]",
                  selected
                    ? "border-cobalt bg-cobalt/5 shadow-sm"
                    : "border-ink/10 bg-white/80 hover:border-ink/25 hover:bg-white"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                    selected ? "bg-cobalt text-primary-foreground" : "bg-ink/5 text-ink-soft"
                  )}
                >
                  {POSITION_LETTERS[position]}
                </span>
                <span className="text-[15px] leading-relaxed text-ink">{option.text}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Question palette */}
      <nav
        aria-label="Question navigation"
        className="mt-5 rounded-3xl border border-ink/10 bg-white/60 p-4 backdrop-blur-xl"
      >
        <div className="flex flex-wrap justify-center gap-1.5">
          {quiz.questions.map((q, i) => {
            const answered = answers[q.id] !== undefined
            const isCurrent = i === current
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to question ${i + 1}${answered ? " (answered)" : " (unanswered)"}`}
                aria-current={isCurrent ? "true" : undefined}
                className={cn(
                  "h-8 w-8 rounded-lg text-xs font-semibold tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  isCurrent
                    ? "scale-110 bg-cobalt text-primary-foreground shadow-sm"
                    : answered
                      ? "border border-cobalt/30 bg-cobalt/10 text-cobalt hover:border-cobalt/50"
                      : "border border-ink/10 bg-white text-ink-soft hover:border-ink/30"
                )}
              >
                {i + 1}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Navigation: Previous (left, secondary) and Next (right, primary) */}
      <div className="mt-6 flex items-stretch justify-between gap-3">
        <Button
          variant="outline"
          disabled={current === 0 || submitting}
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          aria-label="Go to the previous question"
          className="h-12 flex-1 rounded-2xl border-ink/20 bg-secondary/90 px-4 text-[15px] font-semibold text-ink shadow-xs transition-all hover:bg-secondary active:scale-[0.98] sm:flex-none sm:min-w-[132px] sm:px-7"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </Button>
        <Button
          disabled={isLast || submitting}
          onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
          aria-label="Go to the next question"
          className="h-12 flex-1 rounded-2xl px-4 text-[15px] font-semibold shadow-sm transition-all hover:shadow-md active:scale-[0.98] sm:flex-none sm:min-w-[132px] sm:px-7"
        >
          Next
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {/* Submission: kept separate from navigation, centred and well proportioned */}
      <div className="mt-4 flex justify-center">
        <Button
          disabled={submitting}
          onClick={requestSubmit}
          className="h-12 w-full max-w-[300px] rounded-2xl px-6 text-[15px] font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99]"
        >
          {submitting ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          )}
          Submit Quiz
          {unanswered > 0 && !submitting ? (
            <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
              {unanswered} left
            </span>
          ) : null}
        </Button>
      </div>

      {/* Submit confirmation */}
      <AlertDialog open={confirmSubmitOpen} onOpenChange={setConfirmSubmitOpen}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Submit with unanswered questions?</AlertDialogTitle>
            <AlertDialogDescription>
              You still have {unanswered} unanswered{" "}
              {unanswered === 1 ? "question" : "questions"}. Unanswered questions are marked
              incorrect, and answers cannot be changed after submitting.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Keep attempting</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl"
              onClick={() => {
                setConfirmSubmitOpen(false)
                void submit()
              }}
            >
              Submit anyway
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Exit confirmation */}
      <AlertDialog open={confirmExitOpen} onOpenChange={setConfirmExitOpen}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Leave this quiz?</AlertDialogTitle>
            <AlertDialogDescription>
              Your progress in this attempt will be lost. You can start a fresh attempt at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Keep attempting</AlertDialogCancel>
            <AlertDialogAction className="rounded-xl" onClick={onExit}>
              Leave quiz
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
