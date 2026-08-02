import { z } from 'zod'

export const categoryValidation = {
  createCategorySchema: z.object({
    body: z.object({
      name: z.string({ required_error: 'Name is required' }),
     
      // image, meta fields handled by file upload and optional
    })
  }),
  updateCategorySchema: z.object({
    body: z.object({
      name: z.string().optional(),
      
      // image, meta fields handled by file upload and optional
    })
  })
} 