import mongoose, { Schema, Model } from 'mongoose'
import { ILead } from '../types/lead.types'
const leadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    status: { type: String, enum: ['new', 'contacted', 'qualified', 'lost'], default: 'new' },
    source: { type: String, enum: ['website', 'instagram', 'referral'], required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
)
const Lead: Model<ILead> = mongoose.models.Lead ?? mongoose.model<ILead>('Lead', leadSchema)
export default Lead
