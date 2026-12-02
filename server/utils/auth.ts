import { createHash, randomBytes } from 'node:crypto'
import { createError, deleteCookie, getCookie, getRequestHeader, setCookie, type H3Event } from 'h3'
import { prisma } from './prisma'
import { toPublicUser, type PublicUser, type UserRole } from './db'

const SESSION_COOKIE = 'd4_session'
const DEFAULT_SESSION_DAYS = 1
const REMEMBERED_SESSION_DAYS = 30

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')

const sessionCookieOptions = (event: H3Event, maxAge: number) => {
  const forwardedProto = getRequestHeader(event, 'x-forwarded-proto')?.split(',')[0].trim()
  const isPublicHttps = forwardedProto === 'https'

  return {
    httpOnly: true,
    secure: isPublicHttps,
    sameSite: isPublicHttps ? 'none' as const : 'lax' as const,
    path: '/',
    maxAge,
  }
}

export const createSession = async (event: H3Event, userId: number, rememberMe: boolean) => {
  const token = randomBytes(32).toString('base64url')
  const tokenHash = hashToken(token)
  const sessionDays = rememberMe ? REMEMBERED_SESSION_DAYS : DEFAULT_SESSION_DAYS
  const expiresAt = new Date(Date.now() + sessionDays * 24 * 60 * 60 * 1000)
  const userAgent = getRequestHeader(event, 'user-agent')?.slice(0, 255) || null

  await prisma.sessions.create({
    data: {
      token_hash: tokenHash,
      user_id: BigInt(userId),
      expires_at: expiresAt,
      user_agent: userAgent,
    },
  })

  setCookie(event, SESSION_COOKIE, token, sessionCookieOptions(event, sessionDays * 24 * 60 * 60))
}

export const revokeSession = async (event: H3Event) => {
  const token = getCookie(event, SESSION_COOKIE)
  if (token) {
    await prisma.sessions.updateMany({
      where: { token_hash: hashToken(token), revoked_at: null },
      data: { revoked_at: new Date() },
    })
  }
  deleteCookie(event, SESSION_COOKIE, sessionCookieOptions(event, 0))
}

export const getCurrentUser = async (event: H3Event): Promise<PublicUser | null> => {
  const token = getCookie(event, SESSION_COOKIE)
  if (!token) {
    return null
  }

  const session = await prisma.sessions.findFirst({
    where: {
      token_hash: hashToken(token),
      revoked_at: null,
      expires_at: { gt: new Date() },
      users: { account_status: 'active' },
    },
    include: { users: true },
  })

  if (!session) {
    deleteCookie(event, SESSION_COOKIE, sessionCookieOptions(event, 0))
    return null
  }

  await prisma.sessions.update({
    where: { id: session.id },
    data: { last_seen_at: new Date() },
  })

  return toPublicUser(session.users)
}

export const requireUser = async (event: H3Event) => {
  const user = await getCurrentUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Authentication required.' })
  }
  return user
}

export const requireRole = async (event: H3Event, roles: UserRole[]) => {
  const user = await requireUser(event)
  if (!roles.includes(user.role)) {
    throw createError({ statusCode: 403, statusMessage: 'You do not have permission to access this resource.' })
  }
  return user
}

export const normalizeEmail = (value: unknown) => String(value || '').trim().toLowerCase()
export const normalizeUsername = (value: unknown) => String(value || '').trim().toLowerCase()
