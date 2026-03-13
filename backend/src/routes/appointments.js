import express from 'express';
import { z } from 'zod';
import { AppointmentModel } from '../models/Appointment.js';
import { authRequired, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authRequired, requireRole('admin'), async (_req, res, next) => {
  try {
    const appts = await AppointmentModel.find({}, { _id: 0, __v: 0 }).lean();
    res.json(appts);
  } catch (err) {
    next(err);
  }
});

router.get('/me', authRequired, async (req, res, next) => {
  try {
    const appts = await AppointmentModel.find({ patientId: req.user.id }, { _id: 0, __v: 0 }).lean();
    res.json(appts);
  } catch (err) {
    next(err);
  }
});

const bookSchema = z.object({
  patientId: z.string().min(1),
  patientName: z.string().min(1),
  patientImage: z.string().optional(),
  doctorId: z.string().min(1),
  doctorName: z.string().min(1),
  department: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1)
});

router.post('/', authRequired, async (req, res, next) => {
  try {
    const data = bookSchema.parse(req.body);

    // Server-side slot locking
    const clash = await AppointmentModel.findOne({ doctorId: data.doctorId, date: data.date, time: data.time, status: { $ne: 'Cancelled' } }).lean();
    if (clash) return res.status(409).json({ message: 'Slot already booked' });

    const appt = {
      ...data,
      id: `a${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    await AppointmentModel.create(appt);
    res.status(201).json(appt);
  } catch (err) {
    next(err);
  }
});

const statusSchema = z.object({
  status: z.enum(['Pending', 'Approved', 'Completed', 'Cancelled'])
});

router.patch('/:id/status', authRequired, requireRole('admin'), async (req, res, next) => {
  try {
    const { status } = statusSchema.parse(req.body);
    const updated = await AppointmentModel.findOneAndUpdate({ id: req.params.id }, { $set: { status } }, { new: true }).lean();
    if (!updated) return res.status(404).json({ message: 'Not found' });
    const { _id, __v, ...safe } = updated;
    res.json(safe);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authRequired, async (req, res, next) => {
  try {
    const updated = await AppointmentModel.findOneAndUpdate({ id: req.params.id }, { $set: { status: 'Cancelled' } }, { new: true }).lean();
    if (!updated) return res.status(404).json({ message: 'Not found' });
    const { _id, __v, ...safe } = updated;
    res.json(safe);
  } catch (err) {
    next(err);
  }
});

export default router;
