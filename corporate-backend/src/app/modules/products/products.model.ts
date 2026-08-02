import { Schema, model } from 'mongoose'
import { IProduct } from './products.validation'

const ProductSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    image: {
      type: String,
      required: [true, 'Image is required']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true
    },
    coreBrand: {
      type: String,
      required: [true, 'Core brand is required'],
      trim: true
    },
    features: {
      type: [String],
      default: []
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    metaTitle: {
      type: String,
      required: [true, 'Meta title is required'],
      trim: true
    },
    metaDescription: {
      type: String,
      required: [true, 'Meta Description is required'],
      trim: true
    },
    metaImageAlt: {
      type: String,
      required: [true, 'Meta Image Alt Tag is required'],
      trim: true
    },
    metaTags: {
      type: [String],
      required: [true, 'Meta tags is required'],
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true
    }
  }
)

// Add indexes for frequently queried fields
ProductSchema.index({ title: 1 })
ProductSchema.index({ createdAt: -1 })

export const Product = model<IProduct>('Product', ProductSchema)
