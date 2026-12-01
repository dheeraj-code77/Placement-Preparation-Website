import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { programmes } from "../src/data/questions/programmes"
import type { Category } from "../src/data/questions/types"
import { buildCategoryPdf } from "../src/lib/pdf/quiz-pdf"

const CATEGORIES: Array<{
  category: Category
  label: string
  subtitle: string
  filename: string
}> = [
  {
    category: "common",
    label: "Common Placement Quiz",
    subtitle:
      "For all programmes: AICS, CSDA, MTech, BBA and MBA - aptitude, verbal, communication and professional skills.",
    filename: "Career-Catalyst-Common-Placement-Question-Bank.pdf",
  },
  {
    category: "technical",
    label: "Technical Placement Quiz",
    subtitle:
      "AICS (BS in AI & Cyber Security), CSDA (BS in CS & Data Analytics) and MTech tracks.",
    filename: "Career-Catalyst-Technical-Placement-Question-Bank.pdf",
  },
  {
    category: "management",
    label: "Management Placement Quiz",
    subtitle:
      "BBA and MBA tracks - marketing, finance, HR, strategy, operations and analytics.",
    filename: "Career-Catalyst-Management-Placement-Question-Bank.pdf",
  },
]

async function main() {
  const outputDirectory = path.join(process.cwd(), "public", "downloads")
  await mkdir(outputDirectory, { recursive: true })

  for (const config of CATEGORIES) {
    const matchingProgrammes = programmes
      .filter((programme) => programme.category === config.category)
      .map((programme) => ({
        slug: programme.slug,
        name: programme.name,
        blurb: programme.blurb,
        modules: programme.modules.map((module) => ({
          slug: module.slug,
          title: module.title,
          description: module.description,
          questions: module.questions.map((question) => ({
            questionText: question.text,
            optionA: question.options[0],
            optionB: question.options[1],
            optionC: question.options[2],
            optionD: question.options[3],
            correctOption: question.correct,
            explanation: question.explanation,
            difficulty: question.difficulty,
          })),
        })),
      }))
    const questionCount = matchingProgrammes.reduce(
      (total, programme) =>
        total + programme.modules.reduce((count, module) => count + module.questions.length, 0),
      0
    )
    if (questionCount === 0) {
      throw new Error(`No questions found for the ${config.category} category`)
    }

    const pdf = await buildCategoryPdf({
      category: config.category,
      label: config.label,
      subtitle: config.subtitle,
      programmes: matchingProgrammes,
    })
    const outputPath = path.join(outputDirectory, config.filename)
    await writeFile(outputPath, pdf)
    console.log(`Generated ${config.filename} (${questionCount} questions)`)
  }
}

main().catch((error: unknown) => {
  console.error("Could not generate question-bank PDFs:", error)
  process.exitCode = 1
})
