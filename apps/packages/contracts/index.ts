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

export const latestPriceSchema = z.object({
  storeName: z.string().trim().min(1),
  priceKopecks: z.number().int().min(0).nullable(),
  checkedAt: z.string().trim().min(1).nullable(),
})

export const historicalMinimumSchema = z.object({
  storeName: z.string().trim().min(1),
  priceKopecks: z.number().int().min(0),
  checkedAt: z.string().trim().min(1),
})

export const responseProductDetailsSchema = z.object({
  latestPrices: z.array(latestPriceSchema),
  historicalMinimum: historicalMinimumSchema.nullable(),
})

export const responseProductSchema = z.object({
  products: z.array(productSchema),
})

export const collectPricesResponseSchema = z.object({
  message: z.string().trim().min(1),
})
