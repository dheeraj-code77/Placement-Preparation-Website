/**
 * Seeds the Career Catalyst question bank into SQLite.
 * Run: bun scripts/seed.ts   (or: bun run db:seed)
 */
import { PrismaClient } from "@prisma/client"
import { resolveDatabaseUrl } from "../src/lib/db-url"
import { programmes } from "../src/data/questions/programmes"

const db = new PrismaClient({
  // Anchors relative SQLite paths to the project root; see db-url.ts.
  ...(resolveDatabaseUrl() ? { datasourceUrl: resolveDatabaseUrl() } : {}),
})

async function main() {
  console.log("Seeding Career Catalyst question bank...")

  for (const p of programmes) {
    const programme = await db.programme.upsert({
      where: { slug: p.slug },
      update: { name: p.name, category: p.category, blurb: p.blurb },
      create: { slug: p.slug, name: p.name, category: p.category, blurb: p.blurb },
    })

    for (const [index, m] of p.modules.entries()) {
      const moduleRecord = await db.module.upsert({
        where: { slug: m.slug },
        update: {
          title: m.title,
          description: m.description,
          order: index,
          programmeId: programme.id,
        },
        create: {
          slug: m.slug,
          title: m.title,
          description: m.description,
          order: index,
          programmeId: programme.id,
        },
      })

      // Rebuild questions each run for idempotent re-seeding.
      await db.question.deleteMany({ where: { moduleId: moduleRecord.id } })
      for (const q of m.questions) {
        await db.question.create({
          data: {
            moduleId: moduleRecord.id,
            questionText: q.text,
            optionA: q.options[0] ?? "",
            optionB: q.options[1] ?? "",
            optionC: q.options[2] ?? "",
            optionD: q.options[3] ?? "",
            correctOption: q.correct,
            explanation: q.explanation,
            difficulty: q.difficulty,
          },
        })
      }
      console.log(`  [${programme.slug}] ${m.slug}: ${m.questions.length} questions`)
    }
  }

  const [programmeCount, moduleCount, questionCount] = await Promise.all([
    db.programme.count(),
    db.module.count(),
    db.question.count(),
  ])
  console.log(
    `Seed complete. Programmes: ${programmeCount}, Modules: ${moduleCount}, Questions: ${questionCount}`
  )
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
