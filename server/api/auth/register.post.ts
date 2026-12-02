import bcrypt from 'bcryptjs'
import { createError, defineEventHandler, readBody, setResponseStatus } from 'h3'
import { prisma } from '../../utils/prisma'
import { toPublicUser, type UserRole } from '../../utils/db'
import { normalizeEmail, normalizeUsername, createSession } from '../../utils/auth'

interface RegisterBody {
  fullName?: string
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  role?: UserRole
}

const usernamePattern = /^[a-z0-9_]{3,32}$/
const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d).{8,128}$/

export default defineEventHandler(async (event) => {
  const body = await readBody<RegisterBody>(event)
  const fullName = String(body.fullName || '').trim()
  const username = normalizeUsername(body.username)
  const email = normalizeEmail(body.email)
  const password = String(body.password || '')
  const confirmPassword = String(body.confirmPassword || '')
  const role: UserRole = body.role === 'doctor' ? 'doctor' : 'patient'

  if (fullName.length < 2 || fullName.length > 160) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid full name.' })
  }
  if (!usernamePattern.test(username)) {
    throw createError({ statusCode: 400, statusMessage: 'Username must be 3–32 characters using lowercase letters, numbers, or underscores.' })
  }
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid email address.' })
  }
  if (!passwordPattern.test(password)) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be 8–128 characters and include at least one letter and one number.' })
  }
  if (password !== confirmPassword) {
    throw createError({ statusCode: 400, statusMessage: 'Passwords do not match.' })
  }

  const passwordHash = await bcrypt.hash(password, 12)
  const accountStatus = role === 'doctor' ? 'pending' : 'active'

  try {
    const user = await prisma.users.create({
      data: {
        full_name: fullName,
        username,
        email,
        password_hash: passwordHash,
        role,
        account_status: accountStatus,
      },
    })

    const userId = user.id
    if (role === 'doctor') {
      await prisma.doctor_profiles.create({ data: { user_id: userId } })
    } else {
      await prisma.patient_profiles.create({ data: { user_id: userId } })
    }

    const publicUser = toPublicUser(user)

    if (role === 'patient') {
      await createSession(event, publicUser.id, false)
    }

    setResponseStatus(event, 201)
    return {
      message: role === 'doctor'
        ? 'Doctor registration submitted. Your account will be available after verification.'
        : 'Account created successfully.',
      user: publicUser,
    }
  } catch (error: unknown) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      throw createError({ statusCode: 409, statusMessage: 'That email address or username is already in use.' })
    }
    throw error
  }
})
