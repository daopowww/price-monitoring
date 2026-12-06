import { type ActionFunctionArgs, data } from 'react-router'
import { createProductSchema } from '@price-monitoring/packages/contracts'
import { toast } from '@/components/ui/toast.tsx'
import { addProduct } from '@/features/products/api'
import { ZodError } from 'zod'
import { HttpError } from '@/lib/HttpError.ts'

export const addProductAction = async ({ request }: ActionFunctionArgs) => {
  try {
    const productData: unknown = await request.json()
    const parsedData = createProductSchema.parse(productData)

    return await toast.promise(addProduct(parsedData), {
      loading: 'Добавляем продукт',
      success: ({ id }) => ({
        title: 'Товар добавлен успешно',
        description: `Товар добавлен, ${id}`,
      }),
      error: (error: unknown) => ({
        title: 'Ошибка при добавлении товара',
        description:
          error instanceof HttpError
            ? `Статус ${error.status}. ${error.message}`
            : 'Неизвестная ошибка при добавлении товара',
      }),
    })
  } catch (e) {
    if (e instanceof ZodError) {
      toast.add({
        type: 'error',
        title: 'Проверьте форму',
        description: e.issues.map((issue) => issue.message).join('\n'),
      })

      return data(null, { status: 400 })
    }

    const status = e instanceof HttpError ? e.status : 500
    return data({ ok: false }, { status })
  }
}
