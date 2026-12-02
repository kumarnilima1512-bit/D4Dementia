import { createError } from 'h3'
import type { users } from '../../generated/prisma/client'

export type UserRole = 'doctor' | 'patient'
export type AccountStatus = 'active' | 'pending' | 'disabled'

export type DbUser = users

export interface PublicUser {
  id: number
  fullName: string
  username: string
  email: string
  role: UserRole
  accountStatus: AccountStatus
}

export const toNumberId = (value: bigint | number) => Number(value)

export const toPublicUser = (user: Pick<DbUser, 'id' | 'full_name' | 'username' | 'email' | 'role' | 'account_status'>): PublicUser => ({
  id: toNumberId(user.id),
  fullName: user.full_name,
  username: user.username,
  email: user.email,
  role: user.role,
  accountStatus: user.account_status,
})

export const requireDatabaseConfiguration = () => {
  if (!process.env.DATABASE_URL && !process.env.DRIZZLE_DATABASE_URL) {
    throw createError({ statusCode: 500, statusMessage: 'Database configuration is missing.' })
  }
}
