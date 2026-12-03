import { z } from 'zod'

export const createProductSchema = z.object({
  name: z.string().trim().min(1),
  brand: z.string().trim().min(1),
  article: z.string().trim().min(1),
  links: z.array(z.string().trim().min(1).pipe(z.httpUrl())).length(2),
})

export const productSchema = z.object({
  productId: z.number(),
  productName: z.string().trim().min(1).nullable(),
  productBrand: z.string().trim().min(1),
  productArticle: z.string().trim().min(1).nullable(),
})

export const responseProductSchema = z.object({
  products: z.array(productSchema),
})
