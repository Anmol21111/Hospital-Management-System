import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String },
    role: { type: String, enum: ['patient', 'admin'], required: true },
    phone: { type: String },
    image: { type: String }
  },
  { timestamps: true }
);

export const UserModel = mongoose.model('User', userSchema);
