import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

interface IncomingAnswer {
  questionId: number
  selectedOption: number | null
}

function bandFor(percentage: number): { band: string; summary: string } {
  if (percentage >= 85) {
    return {
      band: "Outstanding",
      summary:
        "Placement-ready performance. Maintain sharpness with periodic timed practice and keep reviewing edge cases.",
    }
  }
  if (percentage >= 70) {
    return {
      band: "Strong",
      summary:
        "A strong attempt. Close the gap by studying the explanations for every missed question, then retake to cross 85%.",
    }
  }
  if (percentage >= 50) {
    return {
      band: "Developing",
      summary:
        "The foundation is forming. Review each explanation carefully, practise the weaker topics, and retake the module.",
    }
  }
  return {
    band: "Needs practice",
    summary:
      "Treat this as a diagnostic. Work through the full explanation for every question before attempting the module again.",
  }
}

/**
 * POST /api/quiz/submit
 * Body: { module: string, answers: Array<{ questionId: number, selectedOption: number | null }> }
 *
 * Grades the attempt entirely on the server against the stored answer keys,
 * persists the attempt and per-question answers, and returns the score plus
 * the full review (correct answers + explanations) - revealed only now.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as
      | { module?: unknown; answers?: unknown }
      | null

    const moduleSlug = body?.module
    const incoming = body?.answers

    if (typeof moduleSlug !== "string" || !Array.isArray(incoming)) {
      return NextResponse.json({ error: "Invalid submission payload." }, { status: 400 })
    }

    const moduleRecord = await db.module.findUnique({
      where: { slug: moduleSlug },
      include: { programme: true, questions: true },
    })
    if (!moduleRecord) {
      return NextResponse.json({ error: "Module not found." }, { status: 404 })
    }
    if (moduleRecord.questions.length === 0) {
      return NextResponse.json(
        { error: "This module has no questions to grade." },
        { status: 404 }
      )
    }

    const validIds = new Set(moduleRecord.questions.map((q) => q.id))
    const answerMap = new Map<number, number | null>()

    for (const raw of incoming) {
      const entry = raw as Partial<IncomingAnswer> | null
      if (
        !entry ||
        typeof entry.questionId !== "number" ||
        !Number.isInteger(entry.questionId) ||
        !validIds.has(entry.questionId)
      ) {
        return NextResponse.json(
          { error: "Submission contains an invalid question reference." },
          { status: 400 }
        )
      }
      const selected = entry.selectedOption ?? null
      if (
        selected !== null &&
        (typeof selected !== "number" || !Number.isInteger(selected) || selected < 0 || selected > 3)
      ) {
        return NextResponse.json({ error: "Submission contains an invalid option." }, { status: 400 })
      }
      if (answerMap.has(entry.questionId)) {
        return NextResponse.json(
          { error: "Submission contains duplicate answers for a question." },
          { status: 400 }
        )
      }
      answerMap.set(entry.questionId, selected)
    }

    // Grade against the stored keys.
    let correct = 0
    let incorrect = 0
    let unanswered = 0
    const review = []
    const graded: Array<{
      questionId: number
      selectedOption: number | null
      isCorrect: boolean
    }> = []

    for (const q of moduleRecord.questions) {
      const selected = answerMap.has(q.id) ? (answerMap.get(q.id) as number | null) : null
      const isCorrect = selected !== null && selected === q.correctOption
      if (selected === null) {
        unanswered++
      } else if (isCorrect) {
        correct++
      } else {
        incorrect++
      }
      graded.push({ questionId: q.id, selectedOption: selected, isCorrect })
      review.push({
        id: q.id,
        text: q.questionText,
        difficulty: q.difficulty,
        options: [
          { index: 0, text: q.optionA },
          { index: 1, text: q.optionB },
          { index: 2, text: q.optionC },
          { index: 3, text: q.optionD },
        ],
        selectedOption: selected,
        correctOption: q.correctOption,
        isCorrect,
        explanation: q.explanation,
      })
    }

    const total = moduleRecord.questions.length
    const percentage = total > 0 ? (correct / total) * 100 : 0
    const { band, summary } = bandFor(percentage)

    const attempt = await db.quizAttempt.create({
      data: {
        programmeId: moduleRecord.programmeId,
        moduleId: moduleRecord.id,
        score: correct,
        correctCount: correct,
        incorrectCount: incorrect,
        unansweredCount: unanswered,
        totalQuestions: total,
      },
    })

    await db.attemptAnswer.createMany({
      data: graded.map((g) => ({
        attemptId: attempt.id,
        questionId: g.questionId,
        selectedOption: g.selectedOption,
        isCorrect: g.isCorrect,
      })),
    })

    return NextResponse.json({
      attemptId: attempt.id,
      total,
      correct,
      incorrect,
      unanswered,
      percentage: Math.round(percentage * 10) / 10,
      band,
      summary,
      review,
    })
  } catch (error) {
    console.error("[api/quiz/submit] failed:", error)
    return NextResponse.json(
      { error: "Could not submit the quiz. Please try again." },
      { status: 500 }
    )
  }
}
