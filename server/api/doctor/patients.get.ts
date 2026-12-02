import { defineEventHandler } from 'h3'
import { prisma } from '../../utils/prisma'
import { toNumberId } from '../../utils/db'
import { requireRole } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const doctor = await requireRole(event, ['doctor'])
  const rows = await prisma.doctor_patient_assignments.findMany({
    where: { doctor_id: BigInt(doctor.id), assignment_status: 'active' },
    include: { users_doctor_patient_assignments_patient_idTousers: { include: { patient_profiles: true } } },
    orderBy: { assigned_at: 'desc' },
  })

  return {
    patients: rows.map(assignment => ({
      id: toNumberId(assignment.users_doctor_patient_assignments_patient_idTousers.id),
      fullName: assignment.users_doctor_patient_assignments_patient_idTousers.full_name,
      username: assignment.users_doctor_patient_assignments_patient_idTousers.username,
      email: assignment.users_doctor_patient_assignments_patient_idTousers.email,
      preferredLanguage: assignment.users_doctor_patient_assignments_patient_idTousers.patient_profiles?.preferred_language || 'en',
      assignedAt: assignment.assigned_at,
    })),
  }
})
