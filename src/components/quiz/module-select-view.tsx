"use client"

import { ArrowRight } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { CATEGORY_LABEL, type Category, type MetaModule, type MetaResponse } from "@/lib/types"
import { BackButton, ErrorCard } from "./ui-bits"

interface Props {
  category: Category
  programme: string
  data?: MetaResponse
  loading: boolean
  error?: string
  onStart: (moduleSlug: string, title: string) => void
  onBack: () => void
  onRetry: () => void
}

/** Difficulty mix shown on module cards (matches the bank's uniform design). */
function difficultyMixLabel(count: number): string {
  if (count >= 14) return "3 Int · 7 Adv · 4 Exp"
  if (count >= 12) return "2 Int · 6 Adv · 4 Exp"
  return "2 Int · 5 Adv · 3 Exp"
}

export function ModuleSelectView({
  category,
  programme,
  data,
  loading,
  error,
  onStart,
  onBack,
  onRetry,
}: Props) {
  const meta = data?.programmes.find((p) => p.slug === programme)
  const backLabel = category === "common" ? "All categories" : "Change programme"

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <BackButton label={backLabel} onClick={onBack} />

      <header className="mt-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-teal">
          {CATEGORY_LABEL[category]}
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {meta?.name ?? "Modules"}
        </h1>
        <p className="mt-2 text-[15px] text-ink-soft">
          {meta?.blurb ?? "Choose a module to begin your quiz."}
        </p>
        <span aria-hidden="true" className="mt-3 block h-[3px] w-14 rounded-full bg-teal/60" />
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {loading && !data ? (
          [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-52 rounded-3xl bg-ink/5" />)
        ) : error ? (
          <div className="md:col-span-2 lg:col-span-3">
            <ErrorCard title="Could not load modules" message={error} onRetry={onRetry} />
          </div>
        ) : !meta ? (
          <div className="md:col-span-2 lg:col-span-3">
            <ErrorCard
              title="Programme not found"
              message="This programme could not be found. Go back and pick a programme again."
              onRetry={onBack}
            />
          </div>
        ) : (
          meta.modules.map((m, index) => (
            <ModuleCard key={m.slug} module={m} index={index} onStart={onStart} />
          ))
        )}
      </div>
    </div>
  )
}

function ModuleCard({
  module: m,
  index,
  onStart,
}: {
  module: MetaModule
  index: number
  onStart: (moduleSlug: string, title: string) => void
}) {
  const minutes = m.questionCount // 1 minute per question
  return (
    <button
      type="button"
      onClick={() => onStart(m.slug, m.title)}
      className="group flex flex-col rounded-3xl border border-ink/10 bg-white/65 p-5 text-left shadow-[0_1px_2px_rgba(35,40,56,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/30 hover:shadow-[0_1px_2px_rgba(35,40,56,0.05),0_20px_44px_-20px_rgba(35,40,56,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className="font-display text-xl font-medium leading-none text-ink/25"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-medium text-ink-soft">
          {m.questionCount} questions · {minutes} min
        </span>
      </div>

      <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight text-ink">
        {m.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{m.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="text-[11px] font-medium text-ink-soft/80">
          {difficultyMixLabel(m.questionCount)}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-cobalt">
          Start
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </button>
  )
}
