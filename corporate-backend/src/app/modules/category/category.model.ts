import { Schema, model } from 'mongoose'
import { ICategory } from './category.interface'
 

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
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

CategorySchema.index({ name: 1 })
CategorySchema.index({ createdAt: -1 })

export const Category = model<ICategory>('Category', CategorySchema) 