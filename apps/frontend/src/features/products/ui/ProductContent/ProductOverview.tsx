import type { ProductType } from '@/features/products/api/types'
import { Card, CardContent } from '@/components/ui/card.tsx'
import { ProductTable } from '@/features/products/ui/ProductTable/ProductTable.tsx'

type ProductOverviewProps = {
  products: ProductType[]
}

export const ProductOverview = ({ products }: ProductOverviewProps) => {
  return (
    <Card>
      <CardContent>
        {products.length === 0 ? (
          <span>Пока нет товаров</span>
        ) : (
          <ProductTable products={products} />
        )}
      </CardContent>
    </Card>
  )
}
