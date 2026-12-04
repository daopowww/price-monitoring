import { collectPricesResponseSchema } from '@price-monitoring/packages/contracts'

export const collectProductPrices = async (id: string) => {
  const response = await fetch(`/api/products/${id}/collect`)

  if (!response.ok)
    throw new Error(`Произошла ошибка при сборе товаров. ${response.status}`)

  const data = await response.json()

  const parsedData = collectPricesResponseSchema.safeParse(data)

  if (!parsedData.success)
    throw new Error('Сервер вернул список товаров в неожиданном формате')

  return parsedData.data
}
