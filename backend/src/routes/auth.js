import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { UserModel } from '../models/User.js';

const router = express.Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const user = await UserModel.findOne({ email }).lean();
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    // If user has no passwordHash (legacy), allow any password.
    let ok = true;
    if (user.passwordHash) {
      ok = await bcrypt.compare(password, user.passwordHash);
    }
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const { passwordHash, _id, __v, ...safe } = user;
    res.json({ token, user: safe });
  } catch (err) {
    next(err);
  }
});

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(4),
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = registerSchema.parse(req.body);
    const exists = await UserModel.findOne({ email }).lean();
    if (exists) return res.status(409).json({ message: 'Email already in use' });

    const passwordHash = await bcrypt.hash(password, 10);
    const id = `u${Date.now()}`;
    const created = await UserModel.create({ id, name, email, role: 'patient', passwordHash });

    const token = jwt.sign({ id: created.id, role: created.role, email: created.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: created.id, name: created.name, email: created.email, role: created.role, phone: created.phone, image: created.image } });
  } catch (err) {
    next(err);
  }
});

export default router;
