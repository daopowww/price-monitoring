import {
  apiErrorSchema,
  createProductResponseSchema,
  createProductSchema,
} from '@price-monitoring/packages/contracts'
import { z } from 'zod'
import { HttpError } from '@/lib/HttpError.ts'

type Product = z.infer<typeof createProductSchema>

export const addProduct = async (product: Product) => {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })

  const body: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const parsedBody = apiErrorSchema.safeParse(body)

    throw new HttpError(
      response.status,
      parsedBody.success
        ? parsedBody.data.message
        : `Ошибка при добавлении товара. Статус ${response.status}`
    )
  }

  const parsedData = createProductResponseSchema.safeParse(body)

  if (!parsedData.success)
    throw new Error('Сервер не вернул корректный ID товара')

  return parsedData.data
}
