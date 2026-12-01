import { programmes } from "@/data/questions/programmes"
import type { SeedModule, SeedProgramme } from "@/data/questions/types"
import type {
  Category,
  MetaResponse,
  QuizQuestion,
  QuizResponse,
  SubmitResult,
} from "@/lib/types"

const SECONDS_PER_QUESTION = 60
let attemptNumber = 0

function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function toMetaProgramme(programme: SeedProgramme) {
  const modules = programme.modules.map((module, index) => ({
    id: index + 1,
    slug: module.slug,
    title: module.title,
    description: module.description,
    questionCount: module.questions.length,
  }))

  return {
    slug: programme.slug,
    name: programme.name,
    blurb: programme.blurb,
    category: programme.category,
    moduleCount: modules.length,
    questionCount: modules.reduce((count, module) => count + module.questionCount, 0),
    modules,
  }
}

export function getMeta(category: Category): MetaResponse {
  return {
    category,
    programmes: programmes.filter((programme) => programme.category === category).map(toMetaProgramme),
  }
}

function findModule(moduleSlug: string): {
  programme: SeedProgramme
  module: SeedModule
} | undefined {
  for (const programme of programmes) {
    const moduleData = programme.modules.find((candidate) => candidate.slug === moduleSlug)
    if (moduleData) return { programme, module: moduleData }
  }
  return undefined
}

export function createQuiz(moduleSlug: string): QuizResponse {
  const found = findModule(moduleSlug)
  if (!found) throw new Error(`Unknown quiz module: ${moduleSlug}`)

  const questions = found.module.questions.map((question, index) => ({
    id: index + 1,
    text: question.text,
    difficulty: question.difficulty,
    options: shuffle(question.options.map((text, optionIndex) => ({ index: optionIndex, text }))),
  }))

  return {
    module: { slug: found.module.slug, title: found.module.title },
    programme: { slug: found.programme.slug, name: found.programme.name },
    total: questions.length,
    durationSeconds: questions.length * SECONDS_PER_QUESTION,
    questions,
  }
}

export function gradeQuiz(
  quiz: QuizResponse,
  answers: Record<number, number>
): SubmitResult {
  const found = findModule(quiz.module.slug)
  if (!found) throw new Error(`Unknown quiz module: ${quiz.module.slug}`)

  let correct = 0
  let incorrect = 0
  let unanswered = 0
  const review = quiz.questions.map((question: QuizQuestion) => {
    const source = found.module.questions[question.id - 1]
    const selectedOption = answers[question.id] ?? null
    const isCorrect = selectedOption === source.correct

    if (selectedOption === null) unanswered++
    else if (isCorrect) correct++
    else incorrect++

    return {
      id: question.id,
      text: source.text,
      difficulty: source.difficulty,
      options: source.options.map((text, index) => ({ index, text })),
      selectedOption,
      correctOption: source.correct,
      isCorrect,
      explanation: source.explanation,
    }
  })

  const percentage = quiz.total > 0 ? (correct / quiz.total) * 100 : 0
  const band =
    percentage >= 85
      ? "Outstanding"
      : percentage >= 70
        ? "Strong"
        : percentage >= 50
          ? "Developing"
          : "Needs practice"
  const summaries = {
    Outstanding:
      "Placement-ready performance. Maintain sharpness with periodic timed practice and keep reviewing edge cases.",
    Strong:
      "A strong attempt. Close the gap by studying the explanations for every missed question, then retake to cross 85%.",
    Developing:
      "The foundation is forming. Review each explanation carefully, practise the weaker topics, and retake the module.",
    "Needs practice":
      "Treat this as a diagnostic. Work through the full explanation for every question before attempting the module again.",
  } as const

  attemptNumber++
  return {
    attemptId: attemptNumber,
    total: quiz.total,
    correct,
    incorrect,
    unanswered,
    percentage: Math.round(percentage * 10) / 10,
    band,
    summary: summaries[band],
    review,
  }
}
