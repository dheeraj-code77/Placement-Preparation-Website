"use client"

import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DIFFICULTY_LABEL, type Difficulty } from "@/lib/types"

export function DifficultyChip({
  difficulty,
  className,
}: {
  difficulty: Difficulty
  className?: string
}) {
  const styles: Record<Difficulty, string> = {
    INTERMEDIATE: "bg-ink/5 text-ink-soft",
    ADVANCED: "bg-cobalt/10 text-cobalt",
    EXPERT: "bg-coral/10 text-coral",
  }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide",
        styles[difficulty],
        className
      )}
    >
      {DIFFICULTY_LABEL[difficulty]}
    </span>
  )
}

export function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className="-ml-2 h-9 gap-1.5 rounded-xl px-2.5 text-sm text-ink-soft hover:text-ink"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Button>
  )
}

export function ErrorCard({
  title,
  message,
  onRetry,
}: {
  title: string
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-coral/20 bg-white/70 p-8 text-center shadow-[0_1px_2px_rgba(35,40,56,0.04)] backdrop-blur-xl sm:p-10"
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-coral/10 text-coral">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="mt-6 h-11 gap-2 rounded-2xl px-6">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  )
}
