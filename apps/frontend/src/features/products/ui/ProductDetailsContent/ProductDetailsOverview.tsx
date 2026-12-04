import type { ProductDetailsType } from '@/features/products/types'
import { ProductDetailsTable } from '@/features/products/ui/ProductDetailsTable'
import { HistoricalMinimum } from '@/features/products/ui/HistoricalMinimum'
import { useFetcher } from 'react-router'
import { collectProductAction } from '@/features/products/pages'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'
import { Button } from '@/components/ui/button'

type ProductDetailsOverviewProps = {
  productDetails: ProductDetailsType
}

export const ProductDetailsOverview = ({
  productDetails: { latestPrices, historicalMinimum },
}: ProductDetailsOverviewProps) => {
  const fetcher = useFetcher<typeof collectProductAction>()

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <h2>Последние цены по магазинам</h2>
            <Button
              variant="outline"
              onClick={() => fetcher.submit({}, { method: 'POST' })}
              disabled={fetcher.state !== 'idle'}
            >
              {fetcher.state !== 'idle' ? 'Обновление цен...' : 'Обновить цены'}
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {latestPrices.length === 0 ? (
            <p className="text-muted-foreground">У товара пока нет магазинов</p>
          ) : (
            <ProductDetailsTable latestPrices={latestPrices} />
          )}
        </CardContent>
      </Card>
      <HistoricalMinimum historicalMinimum={historicalMinimum} />
    </div>
  )
}
