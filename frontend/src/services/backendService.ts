import { User, Doctor, Appointment, Message, UserRole, AppointmentStatus } from '../types';
import { INITIAL_DOCTORS, INITIAL_USERS, INITIAL_APPOINTMENTS, INITIAL_MESSAGES } from '../mockData';

// Backend API base
const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

type SyncPayload = {
  doctors: Doctor[];
  users: User[];
  appointments: Appointment[];
  messages: Message[];
};

class BackendService {
  private syncTimer: any = null;

  private getStorage<T>(key: string, initialData: T): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : initialData;
  }

  private setStorage<T>(key: string, data: T): void {
    localStorage.setItem(key, JSON.stringify(data));
    this.scheduleSync();
  }

  async init(): Promise<void> {
    try {
      const res = await fetch(`${API_BASE}/sync/export`);
      if (!res.ok) return;
      const payload = (await res.json()) as SyncPayload;

      if (payload?.doctors?.length)
        localStorage.setItem('hms_doctors', JSON.stringify(payload.doctors));

      if (payload?.users?.length)
        localStorage.setItem('hms_users', JSON.stringify(payload.users));

      if (payload?.appointments?.length)
        localStorage.setItem('hms_appointments', JSON.stringify(payload.appointments));

      if (payload?.messages?.length)
        localStorage.setItem('hms_messages', JSON.stringify(payload.messages));
    } catch {
      // ignore offline
    }
  }

  private scheduleSync() {
    if (this.syncTimer) clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => this.pushToServer(), 600);
  }

  private async pushToServer(): Promise<void> {
    try {
      const payload: SyncPayload = {
        doctors: this.getDoctors(),
        users: this.getUsers(),
        appointments: this.getAppointments(),
        messages: this.getMessages(),
      };

      await fetch(`${API_BASE}/sync/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // ignore
    }
  }

  // ========================
  // DOCTORS
  // ========================

  getDoctors(): Doctor[] {
    return this.getStorage('hms_doctors', INITIAL_DOCTORS);
  }

  getDoctorById(id: string): Doctor | undefined {
    return this.getDoctors().find(d => d.id === id);
  }

  addDoctor(doctor: Omit<Doctor, 'id'>): Doctor {
    const doctors = this.getDoctors();
    const newDoctor = { ...doctor, id: `d${Date.now()}` };
    this.setStorage('hms_doctors', [...doctors, newDoctor]);
    return newDoctor;
  }

  updateDoctor(id: string, updates: Partial<Doctor>): Doctor {
    const doctors = this.getDoctors();
    const updated = doctors.map(d => d.id === id ? { ...d, ...updates } : d);
    this.setStorage('hms_doctors', updated);
    return updated.find(d => d.id === id)!;
  }

  deleteDoctor(id: string): void {
    const doctors = this.getDoctors();
    this.setStorage('hms_doctors', doctors.filter(d => d.id !== id));
  }

  // ========================
  // USERS
  // ========================

  getUsers(): User[] {
    return this.getStorage('hms_users', INITIAL_USERS);
  }

  updateUser(id: string, updates: Partial<User>): User {
    const users = this.getUsers();
    const updated = users.map(u => u.id === id ? { ...u, ...updates } : u);
    this.setStorage('hms_users', updated);
    return updated.find(u => u.id === id)!;
  }

  register(userData: Omit<User, 'id'>): User {
    const users = this.getUsers();
    const newUser = { ...userData, id: `u${Date.now()}` };
    this.setStorage('hms_users', [...users, newUser]);
    return newUser;
  }

  login(email: string): User | null {
    return this.getUsers().find(u => u.email === email) || null;
  }

  // ========================
  // APPOINTMENTS
  // ========================

  getAppointments(): Appointment[] {
    return this.getStorage('hms_appointments', INITIAL_APPOINTMENTS);
  }

  getAppointmentsByUser(userId: string): Appointment[] {
    return this.getAppointments().filter(a => a.patientId === userId);
  }

  isSlotBooked(doctorId: string, date: string, time: string): boolean {
    return this.getAppointments().some(a =>
      a.doctorId === doctorId &&
      a.date === date &&
      a.time === time &&
      a.status !== AppointmentStatus.CANCELLED
    );
  }

  bookAppointment(data: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Appointment | string {
    if (this.isSlotBooked(data.doctorId, data.date, data.time)) {
      return "This time slot is already booked.";
    }

    const appointments = this.getAppointments();

    const newAppt: Appointment = {
      ...data,
      id: `a${Date.now()}`,
      status: AppointmentStatus.PENDING,
      createdAt: new Date().toISOString()
    };

    this.setStorage('hms_appointments', [...appointments, newAppt]);
    return newAppt;
  }

  updateAppointmentStatus(id: string, status: AppointmentStatus): Appointment {
    const updated = this.getAppointments().map(a =>
      a.id === id ? { ...a, status } : a
    );

    this.setStorage('hms_appointments', updated);
    return updated.find(a => a.id === id)!;
  }

  cancelAppointment(id: string): void {
    this.updateAppointmentStatus(id, AppointmentStatus.CANCELLED);
  }

  // ========================
  // CONTACT MESSAGES SYSTEM
  // ========================

  getMessages(): Message[] {
    return this.getStorage('hms_messages', INITIAL_MESSAGES);
  }

  addMessage(message: Omit<Message, 'id' | 'date' | 'status'>): Message {
    const messages = this.getMessages();

    const newMsg: Message = {
      ...message,
      id: `m${Date.now()}`,
      status: "pending",
      date: new Date().toISOString()
    };

    this.setStorage('hms_messages', [newMsg, ...messages]);
    return newMsg;
  }

  replyMessage(id: string, reply: string): Message {
    const updated = this.getMessages().map(m =>
      m.id === id ? { ...m, reply, status: "replied" } : m
    );

    this.setStorage('hms_messages', updated);
    return updated.find(m => m.id === id)!;
  }

  completeMessage(id: string): Message {
    const updated = this.getMessages().map(m =>
      m.id === id ? { ...m, status: "completed" } : m
    );

    this.setStorage('hms_messages', updated);
    return updated.find(m => m.id === id)!;
  }

  deleteMessage(id: string): void {
    const updated = this.getMessages().filter(m => m.id !== id);
    this.setStorage('hms_messages', updated);
  }
}

export const api = new BackendService();
