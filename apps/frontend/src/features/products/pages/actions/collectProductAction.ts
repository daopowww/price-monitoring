import { collectProductPrices } from '@/features/products/api'
import { type ActionFunctionArgs, data } from 'react-router'
import { toast } from '@/components/ui/toast.tsx'
import { HttpError } from '@/lib/HttpError.ts'

export const collectProductAction = async ({ params }: ActionFunctionArgs) => {
  if (!params.productId) throw new Error('В маршруте отсутствует ID товара')

  try {
    return await toast.promise(collectProductPrices(params.productId), {
      loading: 'Обновляем цены…',
      success: ({ message }) => ({
        title: 'Сбор цен завершён',
        description: message,
      }),
      error: (error: unknown) => ({
        title: 'Не удалось обновить цены',
        description:
          error instanceof Error
            ? error.message
            : 'Неизвестная ошибка при сборе цен',
      }),
    })
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500
    return data({ ok: false }, { status })
  }
}
