import { PrismaClient } from '@prisma/client'

const databaseUrl = process.env.DATABASE_URL || process.env.DRIZZLE_DATABASE_URL
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not configured.')
}

const getRuntimeUrl = (url: string) => {
  const parsed = new URL(url)
  if (parsed.hostname.endsWith('tidbcloud.com') && !parsed.searchParams.has('sslaccept')) {
    parsed.searchParams.set('sslaccept', 'strict')
  }
  return parsed.toString()
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasources: { db: { url: getRuntimeUrl(databaseUrl) } },
})

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
