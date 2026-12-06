import { formatCheckedAt, formatPrice } from '@/features/products/utils'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'
import type { ProductDetailsType } from '@/features/products/types'

type HistoricalMinimumProps = {
  historicalMinimum: ProductDetailsType['historicalMinimum']
}

export const HistoricalMinimum = ({
  historicalMinimum,
}: HistoricalMinimumProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Минимум за всё время</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {historicalMinimum === null ? (
          <p className="text-muted-foreground">Пока нет успешных проверок</p>
        ) : (
          <>
            <p className="text-2xl font-semibold">
              {formatPrice(historicalMinimum.priceKopecks)}
            </p>
            <p className="text-sm text-muted-foreground">
              {historicalMinimum.storeName} ·{' '}
              {formatCheckedAt(historicalMinimum.checkedAt)}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}
