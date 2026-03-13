import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    reply: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: String, required: true },
    isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const MessageModel = mongoose.model('Message', messageSchema);
