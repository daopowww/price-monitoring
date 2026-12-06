import { collectPricesResponseSchema } from '@price-monitoring/packages/contracts'
import { HttpError } from '@/lib/HttpError.ts'

export const collectProductPrices = async (id: string) => {
  const response = await fetch(`/api/products/${id}/collect`, {
    method: 'POST',
  })

  const body: unknown = await response.json().catch(() => undefined)
  const parsedData = collectPricesResponseSchema.safeParse(body)

  if (!response.ok) {
    const message = parsedData.success
      ? parsedData.data.message
      : `Запрос на сбор цен завершился с ошибкой HTTP ${response.status}`
    throw new HttpError(response.status, message)
  }

  if (!parsedData.success)
    throw new Error('Сервер вернул результат сбора цен в неожиданном формате')

  return parsedData.data
}
