import { z } from 'zod';

export const diagnosisResultSchema = z.object({
  id: z.string(),
  label: z.string(),
  confidence: z.number().min(0).max(1),
  heatmapUrl: z.string().url(),
  education: z.object({
    title: z.string(),
    description: z.string(),
    symptoms: z.array(z.string()),
    treatment: z.array(z.string()),
    prevention: z.array(z.string()),
  }),
  createdAt: z.string().datetime(),
});

export const caseSchema = z.object({
  id: z.string(),
  patientId: z.string(),
  imageUrl: z.string().url(),
  diagnosis: diagnosisResultSchema,
  status: z.enum(['pending', 'completed', 'consulted']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const casesResponseSchema = z.object({
  cases: z.array(caseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
});

export const uploadResponseSchema = z.object({
  caseId: z.string(),
  diagnosis: diagnosisResultSchema,
});

export const consultationSchema = z.object({
  id: z.string(),
  caseId: z.string(),
  type: z.enum(['chat', 'video']),
  status: z.enum(['scheduled', 'completed', 'cancelled']),
  scheduledAt: z.string().datetime(),
  doctorId: z.string().optional(),
  notes: z.string().optional(),
});

export const bookingSchema = z.object({
  id: z.string(),
  patientId: z.string(),
  hospitalId: z.string(),
  type: z.enum(['in-person', 'teledermatology']),
  scheduledAt: z.string().datetime(),
  status: z.enum(['pending', 'confirmed', 'cancelled']),
  notes: z.string().optional(),
});

export const hospitalSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  phone: z.string(),
  specialties: z.array(z.string()),
});

export const hospitalsResponseSchema = z.object({
  hospitals: z.array(hospitalSchema),
});

export const doctorSchema = z.object({
  id: z.string(),
  name: z.string(),
  specialization: z.string(),
  hospitalId: z.string(),
  availability: z.array(z.object({
    day: z.string(),
    timeSlots: z.array(z.string()),
  })),
});

export const doctorsResponseSchema = z.object({
  doctors: z.array(doctorSchema),
});
