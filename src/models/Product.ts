import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  slug: string;
  description: string;
  category: 'restaurant' | 'spa' | 'real_estate' | 'portfolio' | 'saas' | 'event' | 'landing_page' | 'other';
  previewUrl: string;
  thumbnailUrl: string;
  screenshots: string[];
  tags: string[];
  techStack: string[];
  price: number;
  priceType: 'fixed' | 'on_request' | 'free';
  isPublished: boolean;
  isFeatured: boolean;
  purchaseCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  category: { 
    type: String, 
    enum: ['restaurant', 'spa', 'real_estate', 'portfolio', 'saas', 'event', 'landing_page', 'other'],
    required: true 
  },
  previewUrl: { type: String },
  thumbnailUrl: { type: String, required: true },
  screenshots: [{ type: String }],
  tags: [{ type: String }],
  techStack: [{ type: String }],
  price: { type: Number, default: 0 },
  priceType: { 
    type: String, 
    enum: ['fixed', 'on_request', 'free'],
    default: 'fixed' 
  },
  isPublished: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  purchaseCount: { type: Number, default: 0 },
}, {
  timestamps: true
});

// Index for search and slugs
ProductSchema.index({ title: 'text', tags: 'text' });
ProductSchema.index({ slug: 1 });

export default (mongoose.models.Product as mongoose.Model<IProduct>) || mongoose.model<IProduct>('Product', ProductSchema);
