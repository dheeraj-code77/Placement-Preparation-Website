"use client"

import { useCallback, useEffect, useState } from "react"
import { getMeta } from "@/lib/static-quiz"
import type { Category, MetaResponse, SubmitResult } from "@/lib/types"
import { HomeView } from "./home-view"
import { ModuleSelectView } from "./module-select-view"
import { ProgrammeSelectView } from "./programme-select-view"
import { QuizView } from "./quiz-view"
import { ResultsView } from "./results-view"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

type View =
  | { kind: "home" }
  | { kind: "programme-select"; category: "technical" | "management" }
  | { kind: "module-select"; category: Category; programme: string }
  | {
      kind: "quiz"
      category: Category
      programme: string
      moduleSlug: string
      moduleTitle: string
    }
  | {
      kind: "results"
      category: Category
      programme: string
      moduleSlug: string
      moduleTitle: string
      programmeName: string
      result: SubmitResult
    }

interface MetaState {
  data?: MetaResponse
  loading: boolean
  error?: string
}

export function QuizApp() {
  const [view, setView] = useState<View>({ kind: "home" })
  const [metas, setMetas] = useState<Partial<Record<Category, MetaState>>>(() => ({
    common: { data: getMeta("common"), loading: false },
    technical: { data: getMeta("technical"), loading: false },
    management: { data: getMeta("management"), loading: false },
  }))
  const [attempt, setAttempt] = useState(0)

  const loadMeta = useCallback((category: Category) => {
    const data: MetaResponse = getMeta(category)
    setMetas((prev) => ({ ...prev, [category]: { data, loading: false } }))
  }, [])

  // Return to the top whenever the view (or a fresh attempt) begins.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, attempt])

  const handleStartCategory = (category: Category) => {
    if (category === "common") {
      setView({ kind: "module-select", category, programme: "all" })
    } else {
      setView({ kind: "programme-select", category })
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {view.kind === "home" && <HomeView onStart={handleStartCategory} />}

        {view.kind === "programme-select" && (
          <ProgrammeSelectView
            category={view.category}
            data={metas[view.category]?.data}
            loading={!!metas[view.category]?.loading}
            error={metas[view.category]?.error}
            onSelect={(slug) => setView({ kind: "module-select", category: view.category, programme: slug })}
            onBack={() => setView({ kind: "home" })}
            onRetry={() => loadMeta(view.category)}
          />
        )}

        {view.kind === "module-select" && (
          <ModuleSelectView
            category={view.category}
            programme={view.programme}
            data={metas[view.category]?.data}
            loading={!!metas[view.category]?.loading}
            error={metas[view.category]?.error}
            onStart={(slug, title) =>
              setView({
                kind: "quiz",
                category: view.category,
                programme: view.programme,
                moduleSlug: slug,
                moduleTitle: title,
              })
            }
            onBack={() =>
              view.category === "common"
                ? setView({ kind: "home" })
                : setView({ kind: "programme-select", category: view.category })
            }
            onRetry={() => loadMeta(view.category)}
          />
        )}

        {view.kind === "quiz" && (
          <div key={`quiz-${view.moduleSlug}-${attempt}`} className="animate-in fade-in duration-300">
            <QuizView
              moduleSlug={view.moduleSlug}
              onExit={() =>
                setView({ kind: "module-select", category: view.category, programme: view.programme })
              }
              onComplete={(result, programmeName) =>
                setView({ ...view, kind: "results", programmeName, result })
              }
            />
          </div>
        )}

        {view.kind === "results" && (
          <div className="animate-in fade-in duration-300">
            <ResultsView
              result={view.result}
              moduleTitle={view.moduleTitle}
              programmeName={view.programmeName}
              onRetake={() => {
                setAttempt((a) => a + 1)
                setView({
                  kind: "quiz",
                  category: view.category,
                  programme: view.programme,
                  moduleSlug: view.moduleSlug,
                  moduleTitle: view.moduleTitle,
                })
              }}
              onBackToModules={() =>
                setView({
                  kind: "module-select",
                  category: view.category,
                  programme: view.programme,
                })
              }
            />
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
