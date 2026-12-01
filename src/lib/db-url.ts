import { join, resolve } from 'node:path'

/**
 * Detects the project root even inside a Next.js standalone production
 * server, where server.js chdir's into .next/standalone.
 */
export function detectProjectRoot(): string {
  const cwd = process.cwd()
  const standaloneSuffix = join('.next', 'standalone')
  if (cwd.endsWith(standaloneSuffix) || cwd.endsWith(standaloneSuffix.split('/').join('\\'))) {
    return resolve(cwd, '..', '..')
  }
  return cwd
}

/**
 * Normalises DATABASE_URL so relative SQLite paths work everywhere.
 *
 * Prisma CLI tools resolve relative `file:` URLs against the schema location
 * (prisma/schema.prisma). The query engine inside a standalone production
 * server instead resolves them against the runtime working directory, which
 * breaks after `process.chdir('.next/standalone')`. This helper anchors
 * relative paths to `<project root>/prisma` so both resolve to the same file.
 *
 * Absolute paths (e.g. `file:/var/data/custom.db`) pass through untouched.
 */
export function resolveDatabaseUrl(): string | undefined {
  const url = process.env.DATABASE_URL
  if (!url) return undefined
  if (!url.startsWith('file:')) return url
  const location = url.slice('file:'.length)
  if (location.startsWith('/') || location.startsWith('~')) return url
  const schemaDir = join(detectProjectRoot(), 'prisma')
  return `file:${resolve(schemaDir, location)}`
}
