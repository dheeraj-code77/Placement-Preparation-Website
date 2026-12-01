import { PrismaClient } from '@prisma/client'
import { resolveDatabaseUrl } from './db-url'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const resolvedUrl = resolveDatabaseUrl()

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
    // Anchors relative SQLite paths to the project root; see db-url.ts.
    ...(resolvedUrl ? { datasourceUrl: resolvedUrl } : {}),
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
