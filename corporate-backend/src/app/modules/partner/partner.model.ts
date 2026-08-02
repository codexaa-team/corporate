import { Schema, model } from 'mongoose'
import { IPartner } from './partner.interface'
 

const PartnerSchema = new Schema<IPartner>(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true
    },
    logo: {
      type: String,
      required: [true, 'Logo is required']
    },
    title: {
      type: String,
      required: [true, 'title is required']
    },
    website: {
      type: String,
      required: [true, 'Website is required'],
      trim: true
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true
    }
  }
)

PartnerSchema.index({ name: 1 })
PartnerSchema.index({ createdAt: -1 })

export const Partner = model<IPartner>('Partner', PartnerSchema) 