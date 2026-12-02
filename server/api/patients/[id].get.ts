import { createError, defineEventHandler } from 'h3'
import { prisma } from '../../utils/prisma'
import { requireUser } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const currentUser = await requireUser(event)
  const patientId = Number(event.context.params?.id)

  if (!Number.isSafeInteger(patientId) || patientId < 1) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid patient id.' })
  }

  if (currentUser.role === 'patient' && currentUser.id !== patientId) {
    throw createError({ statusCode: 403, statusMessage: 'Patients can only access their own profile.' })
  }

  if (currentUser.role === 'doctor') {
    const assignment = await prisma.doctor_patient_assignments.findFirst({
      where: { doctor_id: BigInt(currentUser.id), patient_id: BigInt(patientId), assignment_status: 'active' },
    })
    if (!assignment) {
      throw createError({ statusCode: 403, statusMessage: 'This patient is not assigned to you.' })
    }
  }

  const patient = await prisma.users.findFirst({
    where: { id: BigInt(patientId), role: 'patient', account_status: 'active' },
    include: { patient_profiles: true },
  })
  if (!patient) {
    throw createError({ statusCode: 404, statusMessage: 'Patient not found.' })
  }

  return {
    patient: {
      id: Number(patient.id),
      fullName: patient.full_name,
      username: patient.username,
      email: patient.email,
      preferredLanguage: patient.patient_profiles?.preferred_language || 'en',
      dateOfBirth: patient.patient_profiles?.date_of_birth || null,
    },
  }
})
