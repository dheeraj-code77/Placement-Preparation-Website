"use client"

import { ArrowUpRight } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { CATEGORY_LABEL, type MetaResponse } from "@/lib/types"
import { cn } from "@/lib/utils"
import { BackButton, ErrorCard } from "./ui-bits"

interface Props {
  category: "technical" | "management"
  data?: MetaResponse
  loading: boolean
  error?: string
  onSelect: (programmeSlug: string) => void
  onBack: () => void
  onRetry: () => void
}

const ACCENTS = {
  technical: {
    chip: "border-teal/25 bg-teal/5 text-teal",
    hover: "hover:border-teal/40",
  },
  management: {
    chip: "border-coral/25 bg-coral/5 text-coral",
    hover: "hover:border-coral/40",
  },
} as const

export function ProgrammeSelectView({
  category,
  data,
  loading,
  error,
  onSelect,
  onBack,
  onRetry,
}: Props) {
  const accent = ACCENTS[category]
  const programmes = data?.programmes ?? []

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <BackButton label="All categories" onClick={onBack} />

      <header className="mt-3">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {CATEGORY_LABEL[category]}
        </h1>
        <p className="mt-2 text-[15px] text-ink-soft">Select your programme to view its modules.</p>
        <span aria-hidden="true" className="mt-3 block h-[3px] w-14 rounded-full bg-teal/60" />
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {loading && !data ? (
          [0, 1, 2].map((i) => <Skeleton key={i} className="h-48 rounded-3xl bg-ink/5" />)
        ) : error ? (
          <div className="md:col-span-2 lg:col-span-3">
            <ErrorCard title="Could not load programmes" message={error} onRetry={onRetry} />
          </div>
        ) : (
          programmes.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => onSelect(p.slug)}
              className={cn(
                "group flex flex-col rounded-3xl border border-ink/10 bg-white/65 p-6 text-left shadow-[0_1px_2px_rgba(35,40,56,0.04),0_12px_32px_-16px_rgba(35,40,56,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(35,40,56,0.05),0_20px_44px_-20px_rgba(35,40,56,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                accent.hover
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
                    accent.chip
                  )}
                >
                  {p.name}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-ink/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-4 text-lg font-semibold tracking-tight text-ink">{p.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.blurb}</p>
              <div className="mt-auto pt-5 text-xs font-medium text-ink-soft">
                {p.moduleCount} modules · {p.questionCount} questions
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
