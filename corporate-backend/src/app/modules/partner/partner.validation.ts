import { z } from 'zod'

export const partnerValidation = {
  createPartnerSchema: z.object({
    body: z.object({
      companyName: z.string({ required_error: 'Name is required' }),
      title: z.string({ required_error: 'Description is required' }),
      website: z.string({ required_error: 'Website is required' }),
      // logo, meta fields handled by file upload and optional
    })
  }),
  updatePartnerSchema: z.object({
    body: z.object({
      companyName: z.string().optional(),
      title: z.string().optional(),
      website: z.string().optional(),
      // logo, meta fields handled by file upload and optional
    })
  })
} 