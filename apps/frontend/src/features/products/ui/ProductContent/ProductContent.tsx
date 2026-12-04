import { Await, useLoaderData } from 'react-router'
import { Suspense } from 'react'
import { ProductLoader } from '@/features/products/ui/ProductContent/ProductLoader.tsx'
import { ProductError } from '@/features/products/ui/ProductContent/ProductError.tsx'
import { ProductOverview } from '@/features/products/ui/ProductContent/ProductOverview.tsx'
import { productLoader } from '@/features/products/pages'

export const ProductContent = () => {
  const { productData } = useLoaderData<typeof productLoader>()

  return (
    <Suspense fallback={<ProductLoader />}>
      <Await resolve={productData} errorElement={<ProductError />}>
        {(products) => <ProductOverview products={products} />}
      </Await>
    </Suspense>
  )
}
