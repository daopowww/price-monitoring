import { useAsyncError } from 'react-router'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'

export const ProductDetailsError = () => {
  const error = useAsyncError()

  const errorMessage =
    error instanceof Error
      ? error.message
      : 'Произошла неизвестная ошибка во время загрузки данных'

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ошибка загрузки данных</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{errorMessage}</p>
      </CardContent>
    </Card>
  )
}
