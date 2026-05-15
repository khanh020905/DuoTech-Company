import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  productId: mongoose.Types.ObjectId;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: 'bank_transfer' | 'momo' | 'zalo_pay';
  status: 'pending' | 'paid' | 'delivered' | 'refunded';
  totalAmount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  paymentMethod: { 
    type: String, 
    enum: ['bank_transfer', 'momo', 'zalo_pay'],
    default: 'bank_transfer'
  },
  status: { 
    type: String, 
    enum: ['pending', 'paid', 'delivered', 'refunded'],
    default: 'pending'
  },
  totalAmount: { type: Number, required: true },
  notes: { type: String },
}, {
  timestamps: true
});

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
