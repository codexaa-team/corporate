import { z } from 'zod';

export const categoryValidation = {
  createCategory: z.object({
    body: z.object({
      name: z.string({ error: 'Name is required' }),
    })
  }),
  updateCategory: z.object({
    body: z.object({
      name: z.string().optional(),
    })
  })
};

export type ICategory = z.infer<typeof categoryValidation.createCategory.shape.body>; 