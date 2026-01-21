import mongoose, { Document, Schema } from 'mongoose';

export interface IItem extends Document {
  title: string;
  category: string;
  type: 'found' | 'lost';
  location: string;
  date: Date;
  description?: string;
  imageUrl?: string;
  contactInfo?: string;
  status: 'open' | 'claimed' | 'resolved'; // internal status
  createdAt: Date;
}

const ItemSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // e.g., 'Electronics', 'Wallet', etc.
  type: { type: String, required: true, enum: ['found', 'lost'] },
  location: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now },
  description: { type: String },
  imageUrl: { type: String }, // mandatory for 'found' in logic, but schema can be optional
  contactInfo: { type: String },
  status: { type: String, default: 'open' },
}, {
  timestamps: true
});

export default mongoose.model<IItem>('Item', ItemSchema);
