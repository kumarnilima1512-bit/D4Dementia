import bcrypt from 'bcryptjs'
import { createError, defineEventHandler, readBody } from 'h3'
import { prisma } from '../../utils/prisma'
import { toPublicUser } from '../../utils/db'
import { createSession, normalizeEmail, normalizeUsername } from '../../utils/auth'

interface LoginBody {
  identifier?: string
  password?: string
  rememberMe?: boolean
}

export default defineEventHandler(async (event) => {
  const body = await readBody<LoginBody>(event)
  const identifier = String(body.identifier || '').trim()
  const password = String(body.password || '')

  if (!identifier || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Email or username and password are required.' })
  }

  const user = await prisma.users.findFirst({
    where: {
      OR: [
        { username: normalizeUsername(identifier) },
        { email: normalizeEmail(identifier) },
      ],
    },
  })

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid email/username or password.' })
  }
  if (user.account_status === 'pending') {
    throw createError({ statusCode: 403, statusMessage: 'Your account is awaiting verification.' })
  }
  if (user.account_status === 'disabled') {
    throw createError({ statusCode: 403, statusMessage: 'This account has been disabled.' })
  }

  const publicUser = toPublicUser(user)
  await createSession(event, publicUser.id, Boolean(body.rememberMe))

  return { message: 'Signed in successfully.', user: publicUser }
})
