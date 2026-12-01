import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

const SECONDS_PER_QUESTION = 60

function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * GET /api/quiz?module=<module-slug>
 * Returns one shuffled attempt for a module. Correct answers and explanations
 * are intentionally omitted - grading happens server-side on submit.
 * Option order is shuffled per attempt while each option keeps its stable
 * index so the correct-answer mapping is preserved.
 */
export async function GET(req: NextRequest) {
  try {
    const slug = req.nextUrl.searchParams.get("module")
    if (!slug) {
      return NextResponse.json({ error: "Missing module parameter." }, { status: 400 })
    }

    const moduleRecord = await db.module.findUnique({
      where: { slug },
      include: { programme: true, questions: true },
    })
    if (!moduleRecord) {
      return NextResponse.json({ error: "Module not found." }, { status: 404 })
    }
    if (moduleRecord.questions.length === 0) {
      return NextResponse.json(
        { error: "This module has no questions yet. Please try another module." },
        { status: 404 }
      )
    }

    const questions = shuffle(moduleRecord.questions).map((q) => ({
      id: q.id,
      text: q.questionText,
      difficulty: q.difficulty,
      options: shuffle([
        { index: 0, text: q.optionA },
        { index: 1, text: q.optionB },
        { index: 2, text: q.optionC },
        { index: 3, text: q.optionD },
      ]),
    }))

    return NextResponse.json({
      module: { slug: moduleRecord.slug, title: moduleRecord.title },
      programme: { slug: moduleRecord.programme.slug, name: moduleRecord.programme.name },
      total: questions.length,
      durationSeconds: questions.length * SECONDS_PER_QUESTION,
      questions,
    })
  } catch (error) {
    console.error("[api/quiz] failed:", error)
    return NextResponse.json(
      { error: "Could not load the quiz. Please try again." },
      { status: 500 }
    )
  }
}
