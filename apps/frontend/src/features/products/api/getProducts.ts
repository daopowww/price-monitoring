import { responseProductSchema } from '@price-monitoring/packages/contracts'

export const getProducts = async () => {
  const response = await fetch('/api/products')

  if (!response.ok)
    throw new Error(`Ошибка при получении товаров. Статус: ${response.status}`)

  const data: unknown = await response.json()

  const parsedData = responseProductSchema.safeParse(data)

  if (!parsedData.success) return []

  return parsedData.data.products
}
