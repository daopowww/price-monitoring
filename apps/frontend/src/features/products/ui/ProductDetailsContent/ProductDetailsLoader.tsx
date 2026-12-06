import { ProductDetailsTableSkeleton } from '@/features/products/ui/ProductDetailsTable'
import { HistoricalMinimumSkeleton } from '@/features/products/ui/HistoricalMinimum'
import { Skeleton } from '@/components/ui/skeleton.tsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'

export const ProductDetailsLoader = () => {
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-7" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ProductDetailsTableSkeleton />
        </CardContent>
      </Card>
      <HistoricalMinimumSkeleton />
    </div>
  )
}
