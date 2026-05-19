import { Document, Types } from 'mongoose';

export interface ILead extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Instagram' | 'Referral';
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
