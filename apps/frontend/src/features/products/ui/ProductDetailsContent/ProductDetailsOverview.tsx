import type { ProductDetailsType } from '@/features/products/types'
import { ProductDetailsTable } from '@/features/products/ui/ProductDetailsTable'
import { HistoricalMinimum } from '@/features/products/ui/HistoricalMinimum'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'

type ProductDetailsOverviewProps = {
  productDetails: ProductDetailsType
}

export const ProductDetailsOverview = ({
  productDetails: { latestPrices, historicalMinimum },
}: ProductDetailsOverviewProps) => {
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Последние цены по магазинам</h2>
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
