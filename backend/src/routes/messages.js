import express from 'express';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import { MessageModel } from '../models/Message.js';
import { authRequired, requireRole } from '../middleware/auth.js';

const router = express.Router();

/* =============================
   VALIDATION SCHEMAS
============================= */

const createSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1)
});

const replySchema = z.object({
  reply: z.string().min(1)
});

/* =============================
   SEND CONTACT MESSAGE (PUBLIC)
============================= */

router.post('/', async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);

    const msg = await MessageModel.create({
      id: `m${Date.now()}`,
      ...data,
      isRead: false,
      reply: '',
      date: new Date().toISOString()
    });

    res.status(201).json({
      success: true,
      message: "Message received successfully",
      data: msg
    });

  } catch (err) {
    next(err);
  }
});

/* =============================
   GET ALL MESSAGES (ADMIN ONLY)
============================= */

router.get(
  '/',
  authRequired,
  requireRole('admin'),
  async (_req, res, next) => {
    try {
      const msgs = await MessageModel
        .find({}, { __v: 0 })
        .sort({ date: -1 })
        .lean();

      res.json(msgs);

    } catch (err) {
      next(err);
    }
  }
);

/* =============================
   MARK AS READ (ADMIN)
============================= */

router.put(
  '/read/:id',
  authRequired,
  requireRole('admin'),
  async (req, res, next) => {
    try {
      await MessageModel.findOneAndUpdate(
        { id: req.params.id },
        { isRead: true }
      );

      res.json({ success: true });

    } catch (err) {
      next(err);
    }
  }
);

/* =============================
   REPLY + SEND EMAIL (ADMIN)
============================= */

router.put(
  '/reply/:id',
  authRequired,
  requireRole('admin'),
  async (req, res, next) => {
    try {
      const { reply } = replySchema.parse(req.body);

      const message = await MessageModel.findOneAndUpdate(
        { id: req.params.id },
        { reply, isRead: true },
        { new: true }
      );

      if (!message) {
        return res.status(404).json({ error: 'Message not found' });
      }

      /* ===== SEND EMAIL ===== */
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL,
          pass: process.env.PASSWORD
        }
      });

      await transporter.sendMail({
        from: process.env.EMAIL,
        to: message.email,
        subject: 'Reply from Prescripto',
        html: `
          <div style="font-family:Arial;padding:20px">
            <h2>Prescripto Support</h2>
            <p>${reply}</p>
            <br/>
            <small>This is an automated reply from Prescripto.</small>
          </div>
        `
      });

      res.json({
        success: true,
        message: 'Reply sent successfully',
        data: message
      });

    } catch (err) {
      next(err);
    }
  }
);

export default router;
