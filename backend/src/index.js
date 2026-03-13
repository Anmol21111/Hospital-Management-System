import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';

import { connectDB } from './config/db.js';
import syncRouter from './routes/sync.js';
import authRouter from './routes/auth.js';
import doctorsRouter from './routes/doctors.js';
import appointmentsRouter from './routes/appointments.js';
import messagesRouter from './routes/messages.js';

import { DoctorModel } from './models/Doctor.js';
import { UserModel } from './models/User.js';
import { AppointmentModel } from './models/Appointment.js';
import { MessageModel } from './models/Message.js';
import { seedDoctors, seedUsers, seedAppointments, seedMessages } from './utils/seedData.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mediconnect_hms';

const app = express();

app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
  })
);

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'mediconnect-hms-backend' });
});

app.use('/api/sync', syncRouter);
app.use('/api/auth', authRouter);
app.use('/api/doctors', doctorsRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/messages', messagesRouter);

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status = err?.statusCode || err?.status || 500;
  const message = err?.message || 'Server error';
  if (status >= 500) console.error(err);
  res.status(status).json({ message });
});

async function seedIfEmpty() {
  const [dCount, uCount, aCount, mCount] = await Promise.all([
    DoctorModel.countDocuments(),
    UserModel.countDocuments(),
    AppointmentModel.countDocuments(),
    MessageModel.countDocuments(),
  ]);

  if (dCount === 0) await DoctorModel.insertMany(seedDoctors);

  if (uCount === 0) {
    const usersToInsert = [];
    for (const u of seedUsers) {
      const passwordHash = u.password ? await bcrypt.hash(u.password, 10) : undefined;
      const { password, ...rest } = u;
      usersToInsert.push({ ...rest, passwordHash });
    }
    await UserModel.insertMany(usersToInsert);
  }

  if (aCount === 0) await AppointmentModel.insertMany(seedAppointments);
  if (mCount === 0) await MessageModel.insertMany(seedMessages);
}

async function start() {
  if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'dev_secret_change_me';
    console.warn('JWT_SECRET not set; using a dev default. Set JWT_SECRET in backend/.env for production.');
  }

  await connectDB(MONGODB_URI);
  await seedIfEmpty();

  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

start().catch((e) => {
  console.error('Failed to start server:', e);
  process.exit(1);
});
