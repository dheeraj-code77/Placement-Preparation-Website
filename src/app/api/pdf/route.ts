import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { buildCategoryPdf } from "@/lib/pdf/quiz-pdf"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

/**
 * Per-process cache of generated PDFs. The question bank only changes when
 * the database is re-seeded, so generated documents are cached to make
 * repeat downloads instant. Cleared automatically on server restart.
 */
const pdfCache = new Map<string, Uint8Array>()

interface CategoryConfig {
  label: string
  subtitle: string
  filename: string
}

const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  common: {
    label: "Common Placement Quiz",
    subtitle:
      "For all programmes: AICS, CSDA, MTech, BBA and MBA - aptitude, verbal, communication and professional skills.",
    filename: "Career-Catalyst-Common-Placement-Question-Bank.pdf",
  },
  technical: {
    label: "Technical Placement Quiz",
    subtitle: "AICS (BS in AI & Cyber Security), CSDA (BS in CS & Data Analytics) and MTech tracks.",
    filename: "Career-Catalyst-Technical-Placement-Question-Bank.pdf",
  },
  management: {
    label: "Management Placement Quiz",
    subtitle: "BBA and MBA tracks - marketing, finance, HR, strategy, operations and analytics.",
    filename: "Career-Catalyst-Management-Placement-Question-Bank.pdf",
  },
}

/**
 * GET /api/pdf?category=common|technical|management
 * Generates the complete question-bank PDF for a category from live database
 * content and returns it as an attachment download.
 */
export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category")
  const config = category ? CATEGORY_CONFIG[category] : undefined

  if (!config) {
    return NextResponse.json(
      { error: "Invalid category. Expected common, technical or management." },
      { status: 400 }
    )
  }

  try {
    const cached = pdfCache.get(category)
    if (cached) {
      const cachedBlob = new Blob([cached], { type: "application/pdf" })
      return new NextResponse(cachedBlob, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${config.filename}"`,
          "Cache-Control": "no-store",
        },
      })
    }

    const programmes = await db.programme.findMany({
      where: { category },
      orderBy: { id: "asc" },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: { questions: { orderBy: { id: "asc" } } },
        },
      },
    })

    const totalQuestions = programmes.reduce(
      (acc, p) => acc + p.modules.reduce((a, m) => a + m.questions.length, 0),
      0
    )
    if (totalQuestions === 0) {
      return NextResponse.json(
        {
          error:
            "The question bank for this category is empty. Please seed the database and try again.",
        },
        { status: 503 }
      )
    }

    const bytes = await buildCategoryPdf({
      category: category as "common" | "technical" | "management",
      label: config.label,
      subtitle: config.subtitle,
      programmes: programmes.map((p) => ({
        slug: p.slug,
        name: p.name,
        blurb: p.blurb,
        modules: p.modules.map((m) => ({
          slug: m.slug,
          title: m.title,
          description: m.description,
          questions: m.questions.map((q) => ({
            questionText: q.questionText,
            optionA: q.optionA,
            optionB: q.optionB,
            optionC: q.optionC,
            optionD: q.optionD,
            correctOption: q.correctOption,
            explanation: q.explanation,
            difficulty: q.difficulty,
          })),
        })),
      })),
    })
    pdfCache.set(category, bytes)

    const blob = new Blob([bytes], { type: "application/pdf" })
    return new NextResponse(blob, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${config.filename}"`,
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    console.error("[api/pdf] generation failed:", error)
    return NextResponse.json(
      { error: "PDF generation failed. Please try again in a moment." },
      { status: 500 }
    )
  }
}
