export interface DiagnosisResult {
  id: string;
  label: string;
  confidence: number;
  heatmapUrl: string;
  education: {
    title: string;
    description: string;
    symptoms: string[];
    treatment: string[];
    prevention: string[];
  };
  createdAt: string;
}

export interface Case {
  id: string;
  patientId: string;
  imageUrl: string;
  diagnosis: DiagnosisResult;
  status: 'pending' | 'completed' | 'consulted';
  createdAt: string;
  updatedAt: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

export interface Consultation {
  id: string;
  caseId: string;
  type: 'chat' | 'video';
  status: 'scheduled' | 'completed' | 'cancelled';
  scheduledAt: string;
  doctorId?: string;
  notes?: string;
}

export interface Booking {
  id: string;
  patientId: string;
  hospitalId: string;
  type: 'in-person' | 'teledermatology';
  scheduledAt: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  specialties: string[];
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  hospitalId: string;
  availability: {
    day: string;
    timeSlots: string[];
  }[];
}
