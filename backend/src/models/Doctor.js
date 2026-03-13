import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String },
    passwordHash: { type: String },
    department: { type: String, required: true },
    qualification: { type: String, required: true },
    experience: { type: String, required: true },
    fees: { type: Number, required: true },
    address1: { type: String },
    address2: { type: String },
    availableSlots: { type: [String], default: [] },
    image: { type: String, required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export const DoctorModel = mongoose.model('Doctor', doctorSchema);
