import { z } from 'zod'

export const productsValidation = {
  createProduct: z.object({
    body: z.object({
      title: z.string({ required_error: 'Title is required' }),
      model: z.string({ required_error: 'Model is required' }),
      image: z.string({ required_error: 'Image is required' }).optional(),
      brand: z.string({ required_error: 'Brand is required' }),
      isFeatured: z.boolean().optional(),
      coreBrand: z.string({ required_error: 'Core brand is required' }),
      category: z.string({ required_error: 'Category is required' }),
      features: z.array(z.string()).optional(),
      description: z.string({ required_error: 'Description is required' }),
      metaTitle: z.string({ required_error: 'Meta title is required' }),
      metaDescription: z.string({
        required_error: 'Meta description is required'
      }),
      metaImageAlt: z.string({
        required_error: 'Meta image alt tag is required'
      }),
      metaTags: z
        .array(z.string(), { required_error: 'Meta tags are required' })
        .optional()
    })
  }),
  updateProduct: z.object({
    body: z.object({
      title: z.string().optional(),
      model: z.string().optional(),
      image: z.string().optional(),
      brand: z.string().optional(),
      isFeatured: z.boolean().optional(),
      coreBrand: z.string().optional(),
      category: z.string().optional(),
      features: z.array(z.string()).optional(),
      description: z.string().optional(),
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      metaImageAlt: z.string().optional(),
      metaTags: z.array(z.string()).optional()
    })
  })
}

export type IProduct = z.infer<
  typeof productsValidation.createProduct.shape.body
>
