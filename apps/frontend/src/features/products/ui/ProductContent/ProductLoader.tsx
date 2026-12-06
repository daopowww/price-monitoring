import { Card, CardContent } from '@/components/ui/card.tsx'
import { ProductTableSkeleton } from '@/features/products/ui/ProductTable/ProductTableSkeleton.tsx'

export const ProductLoader = () => {
  return (
    <Card>
      <CardContent>
        <ProductTableSkeleton />
      </CardContent>
    </Card>
  )
}
