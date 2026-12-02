import { Await, useLoaderData } from 'react-router'
import { productPageLoader } from '@/features/products/page/loader.ts'
import { Suspense } from 'react'
import { ProductLoader } from '@/features/products/ui/ProductContent/ProductLoader.tsx'
import { ProductError } from '@/features/products/ui/ProductContent/ProductError.tsx'
import { ProductOverview } from '@/features/products/ui/ProductContent/ProductOverview.tsx'

export const ProductContent = () => {
  const { productData } = useLoaderData<typeof productPageLoader>()

  return (
    <Suspense fallback={<ProductLoader />}>
      <Await resolve={productData} errorElement={<ProductError />}>
        {(products) => <ProductOverview products={products} />}
      </Await>
    </Suspense>
  )
}
