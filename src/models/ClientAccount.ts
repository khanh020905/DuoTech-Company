import mongoose, { Schema, Document } from 'mongoose';

export interface IClientAccount extends Document {
  domain: string;
  passwordHash: string;
  companyName: string;
  email: string;
  phone: string;
  plan: 'basic' | 'standard' | 'premium';
  warrantyExpiry: Date;
  status: 'active' | 'expired' | 'suspended';
  createdAt: Date;
}

const ClientAccountSchema = new Schema<IClientAccount>({
  domain: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  companyName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  plan: { type: String, enum: ['basic', 'standard', 'premium'], default: 'basic' },
  warrantyExpiry: { type: Date, required: true },
  status: { type: String, enum: ['active', 'expired', 'suspended'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ClientAccount || mongoose.model<IClientAccount>('ClientAccount', ClientAccountSchema);
