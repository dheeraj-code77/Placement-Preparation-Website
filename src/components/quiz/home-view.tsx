"use client"

import { useState } from "react"
import { AlertCircle, ArrowRight, Briefcase, Code2, Download, Loader2, Users } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { downloadPdf } from "@/lib/static-download"
import type { Category } from "@/lib/types"
import { cn } from "@/lib/utils"

interface CategoryCard {
  slug: Category
  index: string
  title: string
  description: string
  eligibility: string
  icon: typeof Users
  iconClass: string
  numClass: string
  chipClass: string
}

const CARDS: CategoryCard[] = [
  {
    slug: "common",
    index: "01",
    title: "Quiz for All Students",
    description: "Aptitude, English, Communication, HR and Professional Skills.",
    eligibility: "For All Programmes",
    icon: Users,
    iconClass: "bg-ochre/10 text-ochre",
    numClass: "text-ochre/50",
    chipClass: "border-ochre/25 bg-ochre/5 text-ochre",
  },
  {
    slug: "technical",
    index: "02",
    title: "Technical Quiz",
    description: "Programming, DSA, Computer Science, AI, Cybersecurity and Data Analytics.",
    eligibility: "For AICS, CSDA & MTech",
    icon: Code2,
    iconClass: "bg-teal/10 text-teal",
    numClass: "text-teal/50",
    chipClass: "border-teal/25 bg-teal/5 text-teal",
  },
  {
    slug: "management",
    index: "03",
    title: "Management Quiz",
    description: "Marketing, Finance, HR, Strategy, Operations and Business Analytics.",
    eligibility: "For BBA & MBA",
    icon: Briefcase,
    iconClass: "bg-coral/10 text-coral",
    numClass: "text-coral/50",
    chipClass: "border-coral/25 bg-coral/5 text-coral",
  },
]

export function HomeView({ onStart }: { onStart: (category: Category) => void }) {
  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-teal sm:text-xs">
          Practice. Assess. Excel.
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Prepare Better.
          <br />
          <span className="italic">Perform Better.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-[15px] leading-relaxed text-ink-soft sm:text-base">
          Build your placement readiness through structured quizzes designed for different academic
          programmes.
        </p>
      </section>

      <section aria-labelledby="choose-path" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-7 sm:mb-9">
          <h2
            id="choose-path"
            className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
          >
            Choose Your Preparation Path
          </h2>
          <span aria-hidden="true" className="mt-3 block h-[3px] w-14 rounded-full bg-teal/60" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CARDS.map((card) => (
            <CategoryCardView key={card.slug} card={card} onStart={onStart} />
          ))}
        </div>
      </section>
    </>
  )
}

function CategoryCardView({
  card,
  onStart,
}: {
  card: CategoryCard
  onStart: (category: Category) => void
}) {
  const Icon = card.icon
  return (
    <article className="group relative flex flex-col rounded-3xl border border-ink/10 bg-white/65 p-6 shadow-[0_1px_2px_rgba(35,40,56,0.04),0_12px_32px_-16px_rgba(35,40,56,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_1px_2px_rgba(35,40,56,0.05),0_20px_44px_-20px_rgba(35,40,56,0.16)] sm:p-7">
      <div className="flex items-start justify-between">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", card.iconClass)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span
          aria-hidden="true"
          className={cn("font-display text-[28px] font-medium leading-none", card.numClass)}
        >
          {card.index}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{card.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.description}</p>

      <span
        className={cn(
          "mt-4 inline-flex w-fit items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wide",
          card.chipClass
        )}
      >
        {card.eligibility}
      </span>

      <div className="mt-6 flex items-center gap-3">
        <Button
          onClick={() => onStart(card.slug)}
          size="lg"
          className="h-12 flex-1 rounded-2xl text-[15px] font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99]"
        >
          Start Quiz
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>
        <PdfDownloadButton category={card.slug} label={card.title} />
      </div>
    </article>
  )
}

function PdfDownloadButton({ category, label }: { category: Category; label: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle")

  const handleDownload = async () => {
    if (state === "loading") return
    setState("loading")
    try {
      const filename = await downloadPdf(category)
      toast.success("Question bank downloaded", { description: filename })
      setState("idle")
    } catch (error) {
      setState("error")
      toast.error("PDF download failed", {
        description:
          (error instanceof Error ? error.message : "Unknown error") +
          " Press the button again to retry.",
      })
      setTimeout(() => setState("idle"), 2500)
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      aria-label={`Download the ${label} question bank as PDF`}
      title={`Download ${label} PDF`}
      disabled={state === "loading"}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:bg-white hover:text-cobalt hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-95 disabled:cursor-not-allowed"
    >
      {state === "loading" ? (
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      ) : state === "error" ? (
        <AlertCircle className="h-5 w-5 text-coral" aria-hidden="true" />
      ) : (
        <Download className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  )
}
