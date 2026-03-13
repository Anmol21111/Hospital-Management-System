import express from 'express';
import { z } from 'zod';
import { DoctorModel } from '../models/Doctor.js';
import { UserModel } from '../models/User.js';
import { AppointmentModel } from '../models/Appointment.js';
import { MessageModel } from '../models/Message.js';

const router = express.Router();

router.get('/export', async (_req, res, next) => {
  try {
    const [doctors, users, appointments, messages] = await Promise.all([
      DoctorModel.find({}, { _id: 0, __v: 0 }).lean(),
      UserModel.find({}, { _id: 0, __v: 0, passwordHash: 0 }).lean(),
      AppointmentModel.find({}, { _id: 0, __v: 0 }).lean(),
      MessageModel.find({}, { _id: 0, __v: 0 }).lean(),
    ]);

    res.json({ doctors, users, appointments, messages });
  } catch (err) {
    next(err);
  }
});

const payloadSchema = z.object({
  doctors: z.array(z.any()).optional().default([]),
  users: z.array(z.any()).optional().default([]),
  appointments: z.array(z.any()).optional().default([]),
  messages: z.array(z.any()).optional().default([]),
});

router.post('/import', async (req, res, next) => {
  try {
    const payload = payloadSchema.parse(req.body);

    // Upsert by "id" so the frontend can keep generating ids like d123/u123
    const upserts = [];

    for (const d of payload.doctors) {
      if (!d?.id) continue;
      upserts.push(DoctorModel.updateOne({ id: d.id }, { $set: d }, { upsert: true }));
    }
    for (const u of payload.users) {
      if (!u?.id || !u?.email) continue;
      // Don't allow client to overwrite passwordHash.
      const { password, passwordHash, ...safeUser } = u;
      upserts.push(UserModel.updateOne({ id: safeUser.id }, { $set: safeUser }, { upsert: true }));
    }
    for (const a of payload.appointments) {
      if (!a?.id) continue;
      upserts.push(AppointmentModel.updateOne({ id: a.id }, { $set: a }, { upsert: true }));
    }
    for (const m of payload.messages) {
      if (!m?.id) continue;
      upserts.push(MessageModel.updateOne({ id: m.id }, { $set: m }, { upsert: true }));
    }

    await Promise.allSettled(upserts);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
