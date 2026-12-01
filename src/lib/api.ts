import type { Category } from "@/lib/types"

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

async function readErrorMessage(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { error?: unknown }
    if (body && typeof body.error === "string" && body.error.length > 0) {
      return body.error
    }
  } catch {
    // Response body was not JSON - fall through to the generic message.
  }
  return `Request failed (${res.status}). Please try again.`
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(path, { cache: "no-store" })
  if (!res.ok) {
    throw new ApiError(await readErrorMessage(res), res.status)
  }
  return (await res.json()) as T
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  })
  if (!res.ok) {
    throw new ApiError(await readErrorMessage(res), res.status)
  }
  return (await res.json()) as T
}

/**
 * Streams a category question-bank PDF from the server and triggers a
 * browser download. Throws ApiError with the server message on failure
 * so the caller can surface a retry affordance.
 */
export async function downloadPdf(category: Category): Promise<string> {
  const res = await fetch(`/api/pdf?category=${category}`, { cache: "no-store" })
  if (!res.ok) {
    throw new ApiError(await readErrorMessage(res), res.status)
  }
  const blob = await res.blob()
  const disposition = res.headers.get("Content-Disposition") ?? ""
  const match = /filename="?([^";]+)"?/i.exec(disposition)
  const filename = match?.[1] ?? `career-catalyst-${category}-question-bank.pdf`

  const url = URL.createObjectURL(blob)
  try {
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = filename
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }
  return filename
}
