import mongoose, { Schema, Document } from 'mongoose';

export interface IMilestone {
  _id?: string;
  title: string;
  dueDate: Date;
  completedAt?: Date;
  status: 'pending' | 'done';
}

export interface IProject extends Document {
  name: string;
  clientName: string;
  clientContact: {
    email: string;
    phone: string;
  };
  domain: string;
  status: 'proposal' | 'in_progress' | 'review' | 'delivered' | 'on_hold' | 'cancelled';
  type: 'landing_page' | 'ecommerce' | 'web_app' | 'custom';
  assignedTo: mongoose.Types.ObjectId[];
  deadline: Date;
  agreedPrice: number;
  depositPaid: boolean;
  finalPaymentPaid: boolean;
  techStack: string[];
  repoUrl?: string;
  stagingUrl?: string;
  productionUrl?: string;
  notes?: string;
  deliverables: string[];
  milestones: IMilestone[];
  warrantyLinked?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MilestoneSchema = new Schema<IMilestone>({
  title: { type: String, required: true },
  dueDate: { type: Date, required: true },
  completedAt: { type: Date },
  status: { type: String, enum: ['pending', 'done'], default: 'pending' },
});

const ProjectSchema = new Schema<IProject>({
  name: { type: String, required: true },
  clientName: { type: String, required: true },
  clientContact: {
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  domain: { type: String },
  status: { 
    type: String, 
    enum: ['proposal', 'in_progress', 'review', 'delivered', 'on_hold', 'cancelled'],
    default: 'proposal'
  },
  type: { 
    type: String, 
    enum: ['landing_page', 'ecommerce', 'web_app', 'custom'],
    default: 'landing_page'
  },
  assignedTo: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  deadline: { type: Date, required: true },
  agreedPrice: { type: Number, required: true },
  depositPaid: { type: Boolean, default: false },
  finalPaymentPaid: { type: Boolean, default: false },
  techStack: [{ type: String }],
  repoUrl: { type: String },
  stagingUrl: { type: String },
  productionUrl: { type: String },
  notes: { type: String },
  deliverables: [{ type: String }],
  milestones: [MilestoneSchema],
  warrantyLinked: { type: Schema.Types.ObjectId, ref: 'ClientAccount' },
}, {
  timestamps: true
});

delete mongoose.models.Project;
export default mongoose.model<IProject>('Project', ProjectSchema);
