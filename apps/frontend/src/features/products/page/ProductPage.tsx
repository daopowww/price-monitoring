import { Card, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { ProductContent } from '@/features/products/ui/ProductContent/ProductContent.tsx'

export const ProductPage = () => {
  return (
    <div className="flex flex-col p-8">
      <header>
        <Card>
          <CardHeader>
            <CardTitle>
              <h1 className="text-4xl">Товары</h1>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>
      <main>
        <ProductContent />
      </main>
    </div>
  )
}
