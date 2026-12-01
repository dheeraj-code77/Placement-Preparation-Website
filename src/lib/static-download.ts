import type { Category } from "@/lib/types"

const PDF_FILES: Record<Category, string> = {
  common: "Career-Catalyst-Common-Placement-Question-Bank.pdf",
  technical: "Career-Catalyst-Technical-Placement-Question-Bank.pdf",
  management: "Career-Catalyst-Management-Placement-Question-Bank.pdf",
}

export async function downloadPdf(category: Category): Promise<string> {
  const filename = PDF_FILES[category]
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const anchor = document.createElement("a")
  anchor.href = `${basePath}/downloads/${filename}`
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  return filename
}
