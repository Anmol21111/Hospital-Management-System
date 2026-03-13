
export enum UserRole {
  PATIENT = 'patient',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  password?: string;
  department: string;
  qualification: string;
  experience: string;
  fees: String;
  address1?: string;
  address2?: string;
  availableSlots: string[];
  image: string;
  description: string;
}

export enum AppointmentStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientImage?: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  reply?: string;
  status: 'pending' | 'replied' | 'completed';
  createdAt: string;
}
