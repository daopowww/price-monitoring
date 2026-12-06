import { responseProductDetailsSchema } from '@price-monitoring/packages/contracts'

export const getProductDetails = async (id: string) => {
  const response = await fetch(`/api/products/${id}/prices`)

  if (!response.ok)
    throw new Error(
      `Ошибка при получении подробностей о товаре. Статус: ${response.status}`
    )

  const data: unknown = await response.json()

  const parsedData = responseProductDetailsSchema.safeParse(data)

  if (!parsedData.success)
    throw new Error('Сервер вернул список товаров в неожиданном формате')

  return parsedData.data
}
