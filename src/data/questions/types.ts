/**
 * Shared contracts for the Career Catalyst question-bank seed data.
 *
 * Part files (common-a.ts, aics-b.ts, mtech-a.ts, ...) each export a
 * `modules: SeedModule[]` array; programmes.ts assembles them into
 * `SeedProgramme` entries that the seed script loads into SQLite.
 */

export type Difficulty = "INTERMEDIATE" | "ADVANCED" | "EXPERT"

export type Category = "common" | "technical" | "management"

export interface SeedQuestion {
  /** Full question text (plain ASCII). */
  text: string
  /** Exactly four answer options in display order. */
  options: string[]
  /** 0-based index of the correct option inside `options`. */
  correct: number
  /** 2-4 sentences explaining why the answer is correct. */
  explanation: string
  difficulty: Difficulty
}

export interface SeedModule {
  slug: string
  title: string
  description: string
  questions: SeedQuestion[]
}

export interface SeedProgramme {
  slug: string
  name: string
  category: Category
  blurb: string
  modules: SeedModule[]
}
