import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const questions = await db.question.count()
    return NextResponse.json({
      ok: true,
      service: "Career Catalyst Quiz API",
      questions,
    })
  } catch {
    return NextResponse.json(
      { ok: false, service: "Career Catalyst Quiz API" },
      { status: 500 }
    )
  }
}
