import { Suspense } from 'react'
import { Await, useLoaderData } from 'react-router'
import { productDetailsLoader } from '@/features/products/pages'
import {
  ProductDetailsError,
  ProductDetailsLoader,
  ProductDetailsOverview,
} from '@/features/products/ui/ProductDetailsContent'

export const ProductDetailsContent = () => {
  const { productDetailsPromise } = useLoaderData<typeof productDetailsLoader>()

  return (
    <Suspense fallback={<ProductDetailsLoader />}>
      <Await
        resolve={productDetailsPromise}
        errorElement={<ProductDetailsError />}
      >
        {(productDetails) => (
          <ProductDetailsOverview productDetails={productDetails} />
        )}
      </Await>
    </Suspense>
  )
}
