import { z } from 'zod';

export const partnerValidation = {
  createPartner: z.object({
    body: z.object({
      companyName: z.string({ error: 'Company name is required' }),
      logo: z.string().optional(),
      title: z.string({ error: 'Title is required' }),
      website: z.string({ error: 'Website is required' }),
    })
  }),
  updatePartner: z.object({
    body: z.object({
      companyName: z.string().optional(),
      logo: z.string().optional(),
      title: z.string().optional(),
      website: z.string().optional(),
    })
  })
};

export type IPartner = z.infer<typeof partnerValidation.createPartner.shape.body>; 