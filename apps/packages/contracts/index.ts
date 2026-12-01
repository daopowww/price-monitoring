import { z } from 'zod'

export const createProductSchema = z.object({
  name: z.string().trim().min(1),
  brand: z.string().trim().min(1),
  article: z.string().trim().min(1),
  links: z.array(z.string().trim().min(1).pipe(z.httpUrl())).length(2),
})
