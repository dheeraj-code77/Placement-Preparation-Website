import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

const CATEGORIES = ["common", "technical", "management"] as const
type Category = (typeof CATEGORIES)[number]

function isCategory(value: string | null): value is Category {
  return value !== null && (CATEGORIES as readonly string[]).includes(value)
}

/**
 * GET /api/meta?category=common|technical|management
 * Returns the programmes and modules (with question counts) for a category.
 * No answer data is exposed.
 */
export async function GET(req: NextRequest) {
  try {
    const category = req.nextUrl.searchParams.get("category")
    if (!isCategory(category)) {
      return NextResponse.json(
        { error: "Invalid category. Expected common, technical or management." },
        { status: 400 }
      )
    }

    const programmes = await db.programme.findMany({
      where: { category },
      orderBy: { id: "asc" },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: { _count: { select: { questions: true } } },
        },
      },
    })

    const dto = programmes.map((p) => ({
      slug: p.slug,
      name: p.name,
      blurb: p.blurb,
      category: p.category,
      moduleCount: p.modules.length,
      questionCount: p.modules.reduce((acc, m) => acc + m._count.questions, 0),
      modules: p.modules.map((m) => ({
        id: m.id,
        slug: m.slug,
        title: m.title,
        description: m.description,
        questionCount: m._count.questions,
      })),
    }))

    return NextResponse.json({ category, programmes: dto })
  } catch (error) {
    console.error("[api/meta] failed:", error)
    return NextResponse.json(
      { error: "Could not load the quiz structure. Please try again." },
      { status: 500 }
    )
  }
}
