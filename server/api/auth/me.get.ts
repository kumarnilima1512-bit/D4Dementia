import { defineEventHandler } from 'h3'
import { requireUser } from '../../utils/auth'

export default defineEventHandler(async (event) => ({ user: await requireUser(event) }))
