import express from 'express';
import { z } from 'zod';
import { DoctorModel } from '../models/Doctor.js';
import { authRequired, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const doctors = await DoctorModel.find({}, { _id: 0, __v: 0 }).lean();
    res.json(doctors);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const doc = await DoctorModel.findOne({ id: req.params.id }, { _id: 0, __v: 0 }).lean();
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

const doctorSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  email: z.string().email().optional().or(z.literal('')),
  department: z.string().min(1),
  qualification: z.string().min(1),
  experience: z.string().min(1),
  fees: z.number(),
  address1: z.string().optional(),
  address2: z.string().optional(),
  availableSlots: z.array(z.string()).default([]),
  image: z.string().min(1),
  description: z.string().min(1)
});

router.post('/', authRequired, requireRole('admin'), async (req, res, next) => {
  try {
    const body = doctorSchema.parse(req.body);
    const id = body.id || `d${Date.now()}`;
    const created = await DoctorModel.create({ ...body, id });
    const { _id, __v, ...safe } = created.toObject();
    res.status(201).json(safe);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authRequired, requireRole('admin'), async (req, res, next) => {
  try {
    const updates = doctorSchema.partial().parse(req.body);
    const updated = await DoctorModel.findOneAndUpdate({ id: req.params.id }, { $set: updates }, { new: true }).lean();
    if (!updated) return res.status(404).json({ message: 'Not found' });
    const { _id, __v, ...safe } = updated;
    res.json(safe);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authRequired, requireRole('admin'), async (req, res, next) => {
  try {
    await DoctorModel.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
