import type { ProductType } from '@/features/products/types'
import { Card, CardContent, CardHeader } from '@/components/ui/card.tsx'
import { ProductTable } from '@/features/products/ui/ProductTable/ProductTable.tsx'
import { AddProductModal } from '@/features/products/ui/AddProductModal'

type ProductOverviewProps = {
  products: ProductType[]
}

export const ProductOverview = ({ products }: ProductOverviewProps) => {
  return (
    <Card>
      <CardHeader>
        <AddProductModal />
      </CardHeader>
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
