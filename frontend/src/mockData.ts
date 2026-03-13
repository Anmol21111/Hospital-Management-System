
import { Doctor, User, UserRole, Appointment, Message, AppointmentStatus } from './types';

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Sarah Wilson',
    email: 'sarah@mediconnect.com',
    department: 'General Physician',
    qualification: 'MBBS, MD',
    experience: '12 Years',
    fees: 150,
    address1: '123 Medical Center Dr',
    address2: 'Suite 405',
    availableSlots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:30 PM'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Specialist in primary care and general health management.'
  },
  {
    id: 'd2',
    name: 'Dr. Michael Chen',
    email: 'michael@mediconnect.com',
    department: 'Neurologist',
    qualification: 'PhD, MD (Neurology)',
    experience: '8 Years',
    fees: 180,
    address1: '456 Neuro Blvd',
    address2: 'Floor 2',
    availableSlots: ['11:00 AM', '01:00 PM', '03:30 PM'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Expert in brain health and neurodegenerative disorders.'
  },
  {
    id: 'd3',
    name: 'Dr. Elena Rodriguez',
    email: 'elena@mediconnect.com',
    department: 'Gynecologist',
    qualification: 'MD, DGO',
    experience: '10 Years',
    fees: 160,
    address1: '789 Women Care St',
    address2: 'Room 12',
    availableSlots: ['08:00 AM', '11:00 AM', '03:00 PM'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Specialized in women health and reproductive systems.'
  },
  {
    id: 'd4',
    name: 'Dr. James Miller',
    email: 'james@mediconnect.com',
    department: 'Dermatologist',
    qualification: 'MD (Dermatology)',
    experience: '6 Years',
    fees: 140,
    address1: '101 Skin Clinic Ave',
    address2: 'Unit B',
    availableSlots: ['09:00 AM', '01:00 PM', '05:00 PM'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Expert in skin conditions, treatments, and cosmetic procedures.'
  },
  {
    id: 'd5',
    name: 'Dr. Sophia Lee',
    email: 'sophia@mediconnect.com',
    department: 'Pediatrician',
    qualification: 'MD (Pediatrics)',
    experience: '15 Years',
    fees: 130,
    address1: '555 Child Care Ln',
    address2: 'Suite 101',
    availableSlots: ['10:00 AM', '12:30 PM', '04:00 PM'],
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Dedicated to providing quality healthcare for children and infants.'
  },
  {
    id: 'd6',
    name: 'Dr. Robert Brown',
    email: 'robert@mediconnect.com',
    department: 'Gastroenterologist',
    qualification: 'MD, DM (Gastro)',
    experience: '11 Years',
    fees: 170,
    address1: '222 Digestive Health Rd',
    address2: 'Bldg 4',
    availableSlots: ['09:30 AM', '11:30 AM', '02:30 PM'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400',
    description: 'Expert in digestive system disorders and treatments.'
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@hospital.com',
    role: UserRole.ADMIN
  },
  {
    id: 'u2',
    name: 'John Doe',
    email: 'patient@example.com',
    role: UserRole.PATIENT,
    phone: '123-456-7890'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientId: 'u2',
    patientName: 'John Doe',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Wilson',
    department: 'General Physician',
    date: '2024-06-15',
    time: '10:30 AM',
    status: AppointmentStatus.APPROVED,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm1',
    name: 'Alice Smith',
    email: 'alice@example.com',
    message: 'I would like to know about the vaccination schedule.',
    date: new Date().toISOString()
  }
];
