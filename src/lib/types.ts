/** Client-facing DTO contracts shared by the quiz UI and the API routes. */

export type Category = "common" | "technical" | "management"

export type Difficulty = "INTERMEDIATE" | "ADVANCED" | "EXPERT"

export interface MetaModule {
  id: number
  slug: string
  title: string
  description: string
  questionCount: number
}

export interface MetaProgramme {
  slug: string
  name: string
  blurb: string
  category: Category
  moduleCount: number
  questionCount: number
  modules: MetaModule[]
}

export interface MetaResponse {
  category: Category
  programmes: MetaProgramme[]
}

export interface QuizOption {
  /** Stable 0-3 index of the option in stored order (optionA..optionD). */
  index: number
  text: string
}

export interface QuizQuestion {
  id: number
  text: string
  options: QuizOption[]
  difficulty: Difficulty
}

export interface QuizResponse {
  module: { slug: string; title: string }
  programme: { slug: string; name: string }
  total: number
  durationSeconds: number
  questions: QuizQuestion[]
}

export interface ReviewQuestion {
  id: number
  text: string
  options: QuizOption[]
  difficulty: Difficulty
  selectedOption: number | null
  correctOption: number
  isCorrect: boolean
  explanation: string
}

export interface SubmitResult {
  attemptId: number
  total: number
  correct: number
  incorrect: number
  unanswered: number
  percentage: number
  band: string
  summary: string
  review: ReviewQuestion[]
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
  EXPERT: "Expert",
}

export const CATEGORY_LABEL: Record<Category, string> = {
  common: "Quiz for All Students",
  technical: "Technical Quiz",
  management: "Management Quiz",
}
