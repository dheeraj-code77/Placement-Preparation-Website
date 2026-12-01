/**
 * Strict validation for the Career Catalyst question bank.
 * Run: bun scripts/validate-bank.ts
 * Exits non-zero if any check fails.
 */
import { modules as commonA } from "../src/data/questions/common-a"
import { modules as commonB } from "../src/data/questions/common-b"
import { modules as commonC } from "../src/data/questions/common-c"
import { modules as aicsA } from "../src/data/questions/aics-a"
import { modules as aicsB } from "../src/data/questions/aics-b"
import { modules as csdaA } from "../src/data/questions/csda-a"
import { modules as csdaB } from "../src/data/questions/csda-b"
import { modules as mtechA } from "../src/data/questions/mtech-a"
import { modules as mtechB } from "../src/data/questions/mtech-b"
import { modules as bbaA } from "../src/data/questions/bba-a"
import { modules as bbaB } from "../src/data/questions/bba-b"
import { modules as mbaA } from "../src/data/questions/mba-a"
import { modules as mbaB } from "../src/data/questions/mba-b"
import type { SeedModule } from "../src/data/questions/types"

const groups: Array<{ file: string; modules: SeedModule[]; expected: Record<string, number> }> = [
  {
    file: "common-a",
    modules: commonA,
    expected: { "quant-aptitude": 14, "verbal-ability": 12, communication: 10 },
  },
  {
    file: "common-b",
    modules: commonB,
    expected: { "gd-speaking": 10, "resume-branding": 10, "hr-interview": 12 },
  },
  {
    file: "common-c",
    modules: commonC,
    expected: { "corporate-etiquette": 10, "common-tech": 10, "common-assessment": 12 },
  },
  {
    file: "aics-a",
    modules: aicsA,
    expected: { "aics-programming": 10, "aics-dsa": 10, "aics-core-cs": 10 },
  },
  {
    file: "aics-b",
    modules: aicsB,
    expected: { "aics-aiml": 10, "aics-cybersecurity": 10, "aics-projects-interviews": 10 },
  },
  {
    file: "csda-a",
    modules: csdaA,
    expected: { "csda-programming-dsa": 10, "csda-core-cs": 10, "csda-math-stats": 10 },
  },
  {
    file: "csda-b",
    modules: csdaB,
    expected: { "csda-analytics-bi": 10, "csda-ml-predictive": 10, "csda-projects-interviews": 10 },
  },
  {
    file: "mtech-a",
    modules: mtechA,
    expected: {
      "mtech-advanced-programming": 10,
      "mtech-advanced-dsa": 10,
      "mtech-advanced-cs": 10,
      "mtech-system-design": 10,
    },
  },
  {
    file: "mtech-b",
    modules: mtechB,
    expected: {
      "mtech-specialization": 10,
      "mtech-research-methods": 10,
      "mtech-research-interviews": 10,
    },
  },
  {
    file: "bba-a",
    modules: bbaA,
    expected: {
      "bba-fundamentals": 10,
      "bba-marketing": 10,
      "bba-finance": 10,
      "bba-hr": 10,
    },
  },
  {
    file: "bba-b",
    modules: bbaB,
    expected: { "bba-operations": 10, "bba-digital-tools": 10, "bba-case-interviews": 10 },
  },
  {
    file: "mba-a",
    modules: mbaA,
    expected: { "mba-strategy": 10, "mba-marketing": 10, "mba-finance": 10, "mba-shrm": 10 },
  },
  {
    file: "mba-b",
    modules: mbaB,
    expected: {
      "mba-operations-sc": 10,
      "mba-analytics": 10,
      "mba-entrepreneurship": 10,
      "mba-consulting": 10,
    },
  },
]

const expectedMix = (n: number): [number, number, number] =>
  n === 14 ? [3, 7, 4] : n === 12 ? [2, 6, 4] : [2, 5, 3]

const nonAscii = /[^\x00-\x7F]/
const banned = /all of the above|none of the above|cannot be determined/i

let failures = 0
const fail = (msg: string) => {
  failures++
  console.error("  FAIL: " + msg)
}

const seenText = new Map<string, string>()
const slugSeen = new Set<string>()
const globalDifficulty = { INTERMEDIATE: 0, ADVANCED: 0, EXPERT: 0 }
let globalQuestions = 0
let globalModules = 0

console.log("Validating Career Catalyst question bank...\n")

for (const group of groups) {
  console.log(`[${group.file}]`)
  const slugs = group.modules.map((m) => m.slug)
  const expectedSlugs = Object.keys(group.expected)

  if (slugs.length !== expectedSlugs.length) {
    fail(`${group.file}: module count ${slugs.length}, expected ${expectedSlugs.length}`)
  }
  for (const slug of slugs) {
    if (slugSeen.has(slug)) fail(`duplicate module slug across files: ${slug}`)
    slugSeen.add(slug)
  }
  for (const slug of expectedSlugs) {
    if (!slugs.includes(slug)) fail(`${group.file}: missing expected module slug ${slug}`)
  }

  for (const mod of group.modules) {
    const expectedCount = group.expected[mod.slug] ?? 0
    globalModules++

    if (mod.questions.length !== expectedCount) {
      fail(`${mod.slug}: ${mod.questions.length} questions, expected ${expectedCount}`)
    }
    if (!mod.title || mod.title.length < 4) fail(`${mod.slug}: missing title`)
    if (!mod.description || mod.description.length < 10) fail(`${mod.slug}: missing description`)

    const diff: Record<string, number> = { INTERMEDIATE: 0, ADVANCED: 0, EXPERT: 0 }
    const correctIdx = [0, 0, 0, 0]

    mod.questions.forEach((q, i) => {
      const tag = `${mod.slug} Q${i + 1}`
      globalQuestions++

      if (nonAscii.test(q.text)) fail(`${tag}: non-ASCII characters in text`)
      if (q.options.length !== 4) {
        fail(`${tag}: has ${q.options.length} options (expected 4)`)
      }
      q.options.forEach((opt, j) => {
        if (!opt || !opt.trim()) fail(`${tag}: empty option ${j}`)
        if (nonAscii.test(opt)) fail(`${tag}: non-ASCII in option ${j}`)
        if (banned.test(opt)) fail(`${tag}: banned phrase in option ${j}`)
      })
      const lowered = q.options.map((o) => o.trim().toLowerCase())
      const unique = new Set(lowered)
      if (unique.size !== q.options.length) fail(`${tag}: duplicate options`)

      if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) {
        fail(`${tag}: correct index ${q.correct} out of range`)
      } else {
        correctIdx[q.correct]++
      }

      if (!q.explanation || q.explanation.trim().length < 40) {
        fail(`${tag}: explanation too short (<40 chars)`)
      }
      if (nonAscii.test(q.explanation)) fail(`${tag}: non-ASCII in explanation`)

      if (q.difficulty !== "INTERMEDIATE" && q.difficulty !== "ADVANCED" && q.difficulty !== "EXPERT") {
        fail(`${tag}: invalid difficulty "${q.difficulty}"`)
      } else {
        diff[q.difficulty]++
        globalDifficulty[q.difficulty]++
      }

      const norm = q.text.toLowerCase().replace(/\s+/g, " ").trim().slice(0, 90)
      if (seenText.has(norm)) {
        fail(`duplicate question text: "${norm.slice(0, 60)}..." (${seenText.get(norm)} and ${tag})`)
      } else {
        seenText.set(norm, tag)
      }
    })

    const [ei, ea, ee] = expectedMix(mod.questions.length)
    if (diff.INTERMEDIATE !== ei || diff.ADVANCED !== ea || diff.EXPERT !== ee) {
      fail(
        `${mod.slug}: difficulty mix I/A/E = ${diff.INTERMEDIATE}/${diff.ADVANCED}/${diff.EXPERT}, expected ${ei}/${ea}/${ee}`
      )
    }

    const spreadOk = Math.max(...correctIdx) - Math.min(...correctIdx) <= 1
    if (!spreadOk) {
      fail(`${mod.slug}: uneven correct-index spread ${correctIdx.join("/")}`)
    }

    const total = mod.questions.length
    console.log(
      `  ${mod.slug}: ${total} Qs | I/A/E ${diff.INTERMEDIATE}/${diff.ADVANCED}/${diff.EXPERT} | correct spread ${correctIdx.join("/")}`
    )
  }
  console.log("")
}

const pct = (n: number) => ((n / globalQuestions) * 100).toFixed(1) + "%"
console.log("=== GLOBAL ===")
console.log(`Modules: ${globalModules}`)
console.log(`Questions: ${globalQuestions}`)
console.log(
  `Difficulty: INTERMEDIATE ${globalDifficulty.INTERMEDIATE} (${pct(globalDifficulty.INTERMEDIATE)}) / ADVANCED ${globalDifficulty.ADVANCED} (${pct(globalDifficulty.ADVANCED)}) / EXPERT ${globalDifficulty.EXPERT} (${pct(globalDifficulty.EXPERT)})`
)

if (failures > 0) {
  console.error(`\n${failures} FAILURE(S)`)
  process.exit(1)
}
console.log("\nALL CHECKS PASSED")
