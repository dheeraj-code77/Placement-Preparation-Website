import fontkit from "@pdf-lib/fontkit"
import { readFile } from "node:fs/promises"
import path from "node:path"
import {
  PDFDocument,
  rgb,
  type PDFFont,
  type PDFPage,
  type RGB,
} from "pdf-lib"

/**
 * Career Catalyst question-bank PDF builder.
 *
 * Premium academic/corporate style:
 *  - Inter font family (Regular, SemiBold, Bold, Italic).
 *  - Navy / royal / teal / muted-orange palette.
 *  - Coloured section bands, question-number badges, difficulty chips.
 *  - Options on light shaded strips; correct option highlighted with a teal
 *    background and accent bar; answer + explanation in a tinted callout box.
 *  - Compact, information-dense layout: questions flow continuously with no
 *    forced page breaks, tight but comfortable line spacing.
 */

export interface PdfQuestion {
  questionText: string
  optionA: string
  optionB: string
  optionC: string
  optionD: string
  correctOption: number
  explanation: string
  difficulty: string
}

export interface PdfModule {
  slug: string
  title: string
  description: string
  questions: PdfQuestion[]
}

export interface PdfProgramme {
  slug: string
  name: string
  blurb: string
  modules: PdfModule[]
}

export interface PdfCategoryData {
  category: "common" | "technical" | "management"
  label: string
  subtitle: string
  programmes: PdfProgramme[]
}

// ---------- Page geometry ----------
const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 40
const TOP = 40
const BOTTOM = 52
const W = PAGE_W - 2 * MARGIN

// ---------- Palette ----------
function hex(h: string): RGB {
  const n = parseInt(h.slice(1), 16)
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

const NAVY = hex("#1E3A8A") // deep cobalt - primary
const ROYAL = hex("#2E5BAD") // royal blue - accents
const TEAL = hex("#0E7C74") // muted teal - correct answers
const TEAL_BG = hex("#DCEFEA") // light teal tint
const ROYAL_BG = hex("#EDF2FA") // light royal tint (explanation boxes)
const OPT_BG = hex("#F2F4F8") // light neutral (option strips)
const ORANGE = hex("#B45309") // muted orange - difficulty
const ORANGE_BG = hex("#FBEEE1")
const INK = hex("#232838")
const SOFT = hex("#5D6575")
const EXPL = hex("#3E4552")
const HAIR = hex("#D9DEE8")
const WHITE = rgb(1, 1, 1)
const BAND_SUB = hex("#C4D0EC")

// ---------- Typography ----------
const Q_SIZE = 10.2
const Q_LH = 13.6
const OPT_SIZE = 9.6
const OPT_LH = 12.4
const EXP_SIZE = 8.8
const EXP_LH = 11.4

const FONT_FILES = {
  regular: "Inter-Regular.ttf",
  semi: "Inter-SemiBold.ttf",
  bold: "Inter-Bold.ttf",
  italic: "Inter-Italic.ttf",
} as const

/**
 * Normalises text for the embedded Inter fonts. Inter covers a broad Latin
 * + punctuation + math range, so most characters are preserved; only truly
 * exotic codepoints are dropped.
 */
function sanitize(input: string): string {
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/\u00A0/g, " ")
    .replace(/[^\n\x20-\u024F\u2010-\u205E\u2190-\u22FF\u2713]/g, "")
}

class FontMetrics {
  private charWidths = new Map<string, number>()

  constructor(private readonly font: PDFFont) {}

  /**
   * Width of text at a font size, measured as the sum of per-character
   * advances (cached). Matches shaped width to within kerning while being
   * orders of magnitude faster than repeated full layout calls on the
   * embedded Inter fonts.
   */
  width(text: string, size: number): number {
    let total = 0
    for (const ch of text) {
      let w = this.charWidths.get(ch)
      if (w === undefined) {
        w = this.font.widthOfTextAtSize(ch, 1000) / 1000
        this.charWidths.set(ch, w)
      }
      total += w
    }
    return total * size
  }
}

class QuizPdfBuilder {
  private doc!: PDFDocument
  private page!: PDFPage
  private y = 0
  private pageNum = 0
  private runningLabel = ""

  private regular!: PDFFont
  private semi!: PDFFont
  private bold!: PDFFont
  private italic!: PDFFont
  private mRegular!: FontMetrics
  private mSemi!: FontMetrics
  private mBold!: FontMetrics
  private mItalic!: FontMetrics

  static async build(data: PdfCategoryData): Promise<Uint8Array> {
    const builder = new QuizPdfBuilder()
    await builder.init(data)
    builder.cover(data)
    for (const programme of data.programmes) {
      builder.programmeHeader(programme)
      let moduleIndex = 1
      for (const mod of programme.modules) {
        builder.moduleHeader(mod, moduleIndex)
        let qIndex = 1
        for (const question of mod.questions) {
          builder.questionBlock(question, qIndex)
          qIndex++
        }
        moduleIndex++
      }
    }
    builder.footers()
    return builder.doc.save()
  }

  private async init(data: PdfCategoryData) {
    this.doc = await PDFDocument.create()
    this.doc.registerFontkit(fontkit)
    this.doc.setTitle(`${data.label} - Question Bank`)
    this.doc.setAuthor("Career Catalyst - Disha Placement Cell, IIT Patna")
    this.doc.setSubject("Placement preparation question bank")
    this.doc.setCreator("Career Catalyst")
    this.runningLabel = data.label.toUpperCase()

    const dir = path.join(process.cwd(), "src", "lib", "pdf", "fonts")
    const [reg, semi, bold, ital] = await Promise.all([
      readFile(path.join(dir, FONT_FILES.regular)),
      readFile(path.join(dir, FONT_FILES.semi)),
      readFile(path.join(dir, FONT_FILES.bold)),
      readFile(path.join(dir, FONT_FILES.italic)),
    ])
    this.regular = await this.doc.embedFont(reg, { subset: true })
    this.semi = await this.doc.embedFont(semi, { subset: true })
    this.bold = await this.doc.embedFont(bold, { subset: true })
    this.italic = await this.doc.embedFont(ital, { subset: true })
    this.mRegular = new FontMetrics(this.regular)
    this.mSemi = new FontMetrics(this.semi)
    this.mBold = new FontMetrics(this.bold)
    this.mItalic = new FontMetrics(this.italic)

    this.addPage()
  }

  // ---------- Low-level helpers ----------

  private addPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H])
    this.pageNum += 1
    this.y = PAGE_H - TOP
    if (this.pageNum > 1) {
      // Compact running header in the top margin.
      const label = `CAREER CATALYST  ·  ${this.runningLabel}`
      this.page.drawRectangle({
        x: MARGIN,
        y: PAGE_H - 25.5,
        width: 5,
        height: 5,
        color: TEAL,
      })
      this.page.drawText(label, {
        x: MARGIN + 11,
        y: PAGE_H - 24,
        size: 6.8,
        font: this.semi,
        color: SOFT,
      })
    }
  }

  private ensure(height: number) {
    if (this.y - height < BOTTOM) {
      this.addPage()
    }
  }

  /** Word-wraps text (honouring explicit newlines and over-long tokens). */
  private wrap(text: string, fm: FontMetrics, size: number, maxWidth: number): string[] {
    const lines: string[] = []
    for (const paragraph of sanitize(text).split("\n")) {
      const words = paragraph.split(" ").filter((w) => w.length > 0)
      if (words.length === 0) {
        continue
      }
      let line = ""
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word
        if (fm.width(candidate, size) <= maxWidth) {
          line = candidate
          continue
        }
        if (line) {
          lines.push(line)
        }
        if (fm.width(word, size) > maxWidth) {
          let chunk = ""
          for (const ch of word) {
            if (fm.width(chunk + ch, size) > maxWidth) {
              lines.push(chunk)
              chunk = ch
            } else {
              chunk += ch
            }
          }
          line = chunk
        } else {
          line = word
        }
      }
      if (line) {
        lines.push(line)
      }
    }
    return lines
  }

  /** Draws pre-wrapped lines at x with per-line page-break safety. */
  private drawLines(
    lines: string[],
    x: number,
    font: PDFFont,
    size: number,
    color: RGB,
    lineHeight: number
  ) {
    for (const line of lines) {
      this.ensure(lineHeight)
      this.page.drawText(line, { x, y: this.y - size, size, font, color })
      this.y -= lineHeight
    }
  }

  /** Filled rectangle specified by its top edge (PDF y axis points up). */
  private rect(x: number, topY: number, w: number, h: number, fill: RGB) {
    this.page.drawRectangle({ x, y: topY - h, width: w, height: h, color: fill })
  }

  private rule(color = HAIR, thickness = 0.5, x0 = MARGIN, x1 = PAGE_W - MARGIN) {
    this.page.drawLine({
      start: { x: x0, y: this.y },
      end: { x: x1, y: this.y },
      thickness,
      color,
    })
  }

  // ---------- Document sections ----------

  /** Compact title section on page 1 - content starts on the same page. */
  private cover(data: PdfCategoryData) {
    const totalModules = data.programmes.reduce((acc, p) => acc + p.modules.length, 0)
    const totalQuestions = data.programmes.reduce(
      (acc, p) => acc + p.modules.reduce((a, m) => a + m.questions.length, 0),
      0
    )
    const counts = { INTERMEDIATE: 0, ADVANCED: 0, EXPERT: 0 } as Record<string, number>
    for (const p of data.programmes) {
      for (const m of p.modules) {
        for (const q of m.questions) {
          const key = (q.difficulty || "").toUpperCase()
          counts[key] = (counts[key] ?? 0) + 1
        }
      }
    }
    const pctFor = (k: string) =>
      totalQuestions > 0 ? Math.round(((counts[k] ?? 0) / totalQuestions) * 100) : 0
    const generated = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })

    // Brand band.
    const bandTop = this.y
    const bandH = 78
    this.rect(MARGIN, bandTop, W, bandH, NAVY)
    this.rect(MARGIN, bandTop, 5, bandH, TEAL)
    this.page.drawText("CAREER CATALYST", {
      x: MARGIN + 20,
      y: bandTop - 30,
      size: 15,
      font: this.bold,
      color: WHITE,
    })
    this.page.drawText("Disha Placement Cell  ·  Student Technical Council  ·  IIT Patna", {
      x: MARGIN + 20,
      y: bandTop - 47,
      size: 8.4,
      font: this.regular,
      color: BAND_SUB,
    })
    const pillText = "QUESTION BANK"
    const pillW = this.mBold.width(pillText, 8.2) + 22
    const pillX = MARGIN + W - pillW - 16
    this.rect(pillX, bandTop - 13, pillW, 19, TEAL)
    this.page.drawText(pillText, {
      x: pillX + (pillW - this.mBold.width(pillText, 8.2)) / 2,
      y: bandTop - 13 - 13,
      size: 8.2,
      font: this.bold,
      color: WHITE,
    })

    this.y = bandTop - bandH - 16

    // Category title + subtitle.
    const titleLines = this.wrap(data.label, this.mBold, 22, W)
    this.drawLines(titleLines, MARGIN, this.bold, 22, NAVY, 26)
    this.y -= 2
    const subLines = this.wrap(data.subtitle, this.mRegular, 10, W)
    this.drawLines(subLines, MARGIN, this.regular, 10, SOFT, 13.5)

    this.y -= 8

    // Stat chips.
    const chips: Array<[string, string]> = [
      [String(data.programmes.length), "Programmes"],
      [String(totalModules), "Modules"],
      [String(totalQuestions), "Questions"],
    ]
    let cx = MARGIN
    const chipH = 19
    for (const [value, name] of chips) {
      const label = `${value} ${name}`
      const textW = this.mSemi.width(label, 8.6)
      const chipW = textW + 20
      this.rect(cx, this.y, chipW, chipH, ROYAL_BG)
      this.page.drawText(label, {
        x: cx + (chipW - textW) / 2,
        y: this.y - 13,
        size: 8.6,
        font: this.semi,
        color: NAVY,
      })
      cx += chipW + 8
    }
    this.y -= chipH + 6

    // Meta line: honest difficulty distribution + date.
    const mix = `Difficulty mix: ${pctFor("INTERMEDIATE")}% Intermediate  ·  ${pctFor(
      "ADVANCED"
    )}% Advanced  ·  ${pctFor("EXPERT")}% Expert    |    Generated on ${generated}`
    this.page.drawText(mix, { x: MARGIN, y: this.y - 7.5, size: 7.4, font: this.regular, color: SOFT })
    this.y -= 16

    this.y -= 4
    this.rule(TEAL, 1.5)
    this.y -= 10
  }

  /** Navy programme band - flows inline, no page break. */
  private programmeHeader(programme: PdfProgramme) {
    const questionCount = programme.modules.reduce((a, m) => a + m.questions.length, 0)
    const bandH = 26
    this.ensure(bandH + 50)

    const bandTop = this.y
    this.rect(MARGIN, bandTop, W, bandH, NAVY)
    this.rect(MARGIN, bandTop, 4, bandH, TEAL)
    this.page.drawText(programme.name, {
      x: MARGIN + 14,
      y: bandTop - 17,
      size: 12,
      font: this.bold,
      color: WHITE,
    })
    const meta = `${programme.modules.length} modules  ·  ${questionCount} questions`
    const metaW = this.mRegular.width(meta, 8)
    this.page.drawText(meta, {
      x: PAGE_W - MARGIN - metaW - 12,
      y: bandTop - 16,
      size: 8,
      font: this.regular,
      color: BAND_SUB,
    })
    this.y = bandTop - bandH - 11
  }

  /** Teal module band with description - flows inline. */
  private moduleHeader(mod: PdfModule, index: number) {
    const bandH = 21
    const descLines = mod.description
      ? this.wrap(mod.description, this.mItalic, 8.4, W)
      : []
    this.ensure(bandH + 14 + descLines.length * 10.8 + 46)

    const bandTop = this.y
    this.rect(MARGIN, bandTop, W, bandH, TEAL)
    const moduleLabel = `MODULE ${index}`
    this.page.drawText(moduleLabel, {
      x: MARGIN + 12,
      y: bandTop - 14,
      size: 7,
      font: this.bold,
      color: hex("#B7E0DB"),
    })
    const labelW = this.mBold.width(moduleLabel, 7)
    this.page.drawText(mod.title, {
      x: MARGIN + 12 + labelW + 10,
      y: bandTop - 14.5,
      size: 10.4,
      font: this.bold,
      color: WHITE,
    })
    const qMeta = `${mod.questions.length} questions`
    const qMetaW = this.mRegular.width(qMeta, 7.8)
    this.page.drawText(qMeta, {
      x: PAGE_W - MARGIN - qMetaW - 12,
      y: bandTop - 14,
      size: 7.8,
      font: this.regular,
      color: hex("#CBEBE7"),
    })
    this.y = bandTop - bandH - 7

    if (descLines.length > 0) {
      this.drawLines(descLines, MARGIN, this.italic, 8.4, SOFT, 10.8)
      this.y -= 3
    }
    this.y -= 4
  }

  /** One question: badge, difficulty chip, options, highlighted answer, explanation. */
  private questionBlock(question: PdfQuestion, index: number) {
    const optionTexts = [
      question.optionA,
      question.optionB,
      question.optionC,
      question.optionD,
    ]
    const letters = ["A", "B", "C", "D"]
    const difficulty = (question.difficulty || "").toUpperCase()

    // --- Question header row: number badge + difficulty chip ---
    const badgeText = `Q${index}`
    const badgeW = Math.max(28, this.mBold.width(badgeText, 8.4) + 16)
    const badgeH = 14
    const chipW = this.mSemi.width(difficulty, 6.6) + 16
    const chipH = 12

    const qLines = this.wrap(question.questionText, this.mSemi, Q_SIZE, W)
    this.ensure(17 + qLines.length * Q_LH)

    this.rect(MARGIN, this.y, badgeW, badgeH, NAVY)
    this.page.drawText(badgeText, {
      x: MARGIN + (badgeW - this.mBold.width(badgeText, 8.4)) / 2,
      y: this.y - 10.5,
      size: 8.4,
      font: this.bold,
      color: WHITE,
    })
    const chipX = PAGE_W - MARGIN - chipW
    this.rect(chipX, this.y, chipW, chipH, ORANGE_BG)
    this.page.drawText(difficulty, {
      x: chipX + (chipW - this.mSemi.width(difficulty, 6.6)) / 2,
      y: this.y - 8.8,
      size: 6.6,
      font: this.semi,
      color: ORANGE,
    })
    this.y -= badgeH + 4

    // --- Question text (SemiBold ink) ---
    this.drawLines(qLines, MARGIN, this.semi, Q_SIZE, INK, Q_LH)
    this.y -= 5

    // --- Options on shaded strips; correct option highlighted ---
    const stripX = MARGIN + 8
    const stripW = W - 8
    const textX = stripX + 24
    const textMaxW = stripW - 34
    optionTexts.forEach((optionText, i) => {
      const isCorrect = i === question.correctOption
      const lines = this.wrap(optionText, this.mRegular, OPT_SIZE, textMaxW)
      const stripH = 4.5 + lines.length * OPT_LH + 4.5
      this.ensure(stripH + 2.5)

      this.rect(stripX, this.y, stripW, stripH, isCorrect ? TEAL_BG : OPT_BG)
      if (isCorrect) {
        this.rect(stripX, this.y, 2.5, stripH, TEAL)
      }
      // Letter marker.
      this.page.drawText(letters[i], {
        x: stripX + 10,
        y: this.y - 11.8,
        size: 9,
        font: this.bold,
        color: isCorrect ? TEAL : SOFT,
      })
      // Option text lines.
      let ly = this.y - 11.8
      for (const line of lines) {
        this.page.drawText(line, {
          x: textX,
          y: ly,
          size: OPT_SIZE,
          font: this.regular,
          color: isCorrect ? EXPL : INK,
        })
        ly -= OPT_LH
      }
      // "Correct answer" tag when the strip has room for it.
      if (isCorrect) {
        const tag = "CORRECT ANSWER"
        const tagW = this.mSemi.width(tag, 6.4)
        const lastW = lines.length > 0 ? this.mRegular.width(lines[lines.length - 1], OPT_SIZE) : 0
        if (textX + lastW + tagW + 14 < stripX + stripW) {
          this.page.drawText(tag, {
            x: stripX + stripW - tagW - 8,
            y: ly + OPT_LH,
            size: 6.4,
            font: this.semi,
            color: TEAL,
          })
        }
      }
      this.y -= stripH + 2.5
    })

    this.y -= 3

    // --- Answer + explanation callout ---
    const answerLine = `Answer: ${letters[question.correctOption] ?? "?"}`
    const explLines = this.wrap(question.explanation, this.mRegular, EXP_SIZE, W - 26)
    const boxH = 5 + 12 + 2 + explLines.length * EXP_LH + 5
    this.ensure(boxH)

    this.rect(MARGIN, this.y, W, boxH, ROYAL_BG)
    this.rect(MARGIN, this.y, 2.5, boxH, ROYAL)
    this.page.drawText(answerLine, {
      x: MARGIN + 12,
      y: this.y - 12,
      size: 9.4,
      font: this.bold,
      color: NAVY,
    })
    let ey = this.y - 12 - 10
    for (const line of explLines) {
      this.page.drawText(line, {
        x: MARGIN + 12,
        y: ey,
        size: EXP_SIZE,
        font: this.regular,
        color: EXPL,
      })
      ey -= EXP_LH
    }
    this.y -= boxH + 5

    // --- Thin separator between questions ---
    this.y -= 4
    this.rule(HAIR, 0.5)
    this.y -= 8
  }

  private footers() {
    const pages = this.doc.getPages()
    pages.forEach((page, i) => {
      page.drawLine({
        start: { x: MARGIN, y: 38 },
        end: { x: PAGE_W - MARGIN, y: 38 },
        thickness: 0.5,
        color: HAIR,
      })
      page.drawText("Career Catalyst  ·  Disha Placement Cell  ·  IIT Patna", {
        x: MARGIN,
        y: 27,
        size: 7,
        font: this.regular,
        color: SOFT,
      })
      const label = `Page ${i + 1} of ${pages.length}`
      const labelW = this.mSemi.width(label, 7.4)
      page.drawText(label, {
        x: PAGE_W - MARGIN - labelW,
        y: 27,
        size: 7.4,
        font: this.semi,
        color: SOFT,
      })
    })
  }
}

export async function buildCategoryPdf(data: PdfCategoryData): Promise<Uint8Array> {
  return QuizPdfBuilder.build(data)
}
