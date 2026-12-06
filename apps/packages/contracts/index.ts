import { z } from 'zod'

export const productLinkSchema = z
  .string()
  .trim()
  .min(1, { error: 'Вставьте ссылку на товар' })
  .pipe(
    z.httpUrl({
      error: 'Введите корректную ссылку, начинающуюся с http:// или https://',
    })
  )

export const createProductSchema = z.object({
  name: z.string().trim().min(1, { error: 'Введите название товара' }),
  brand: z.string().trim().min(1, { error: 'Введите название бренда' }),
  article: z.string().trim().min(1, { error: 'Введите артикул товара' }),
  links: z.array(productLinkSchema).length(2, {
    error: 'Укажите две ссылки на товар',
  }),
})

export const createProductResponseSchema = z.object({
  id: z.number().int().positive(),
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

export const apiErrorSchema = z.object({
  message: z.string().trim().min(1),
})
