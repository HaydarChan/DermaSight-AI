import { 
  casesResponseSchema, 
  uploadResponseSchema, 
  hospitalsResponseSchema,
  doctorsResponseSchema,
  type Case,
  type DiagnosisResult,
  type Hospital,
  type Doctor
} from './schemas';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new ApiError(response.status, `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Upload image and get diagnosis
export async function uploadImage(file: File): Promise<{
  caseId: string;
  diagnosis: DiagnosisResult;
}> {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new ApiError(response.status, 'Failed to upload image');
  }

  const data = await response.json();
  return uploadResponseSchema.parse(data);
}

// Get cases with pagination
export async function getCases(page = 1, limit = 10): Promise<{
  cases: Case[];
  total: number;
  page: number;
  limit: number;
}> {
  const data = await fetchApi(`/cases?page=${page}&limit=${limit}`);
  return casesResponseSchema.parse(data);
}

// Get single case
export async function getCase(caseId: string): Promise<Case> {
  const data = await fetchApi(`/cases/${caseId}`);
  return casesResponseSchema.shape.cases.element.parse(data);
}

// Get hospitals
export async function getHospitals(): Promise<{ hospitals: Hospital[] }> {
  const data = await fetchApi('/hospitals');
  return hospitalsResponseSchema.parse(data);
}

// Get doctors
export async function getDoctors(): Promise<{ doctors: Doctor[] }> {
  const data = await fetchApi('/doctors');
  return doctorsResponseSchema.parse(data);
}

// Book consultation
export async function bookConsultation(booking: {
  caseId: string;
  type: 'chat' | 'video';
  scheduledAt: string;
  notes?: string;
}): Promise<{ id: string }> {
  const data = await fetchApi('/consultations', {
    method: 'POST',
    body: JSON.stringify(booking),
  });
  return { id: data.id };
}

// Book hospital appointment
export async function bookHospital(booking: {
  hospitalId: string;
  type: 'in-person' | 'teledermatology';
  scheduledAt: string;
  notes?: string;
}): Promise<{ id: string }> {
  const data = await fetchApi('/bookings', {
    method: 'POST',
    body: JSON.stringify(booking),
  });
  return { id: data.id };
}
