import type { LoaderFunctionArgs } from 'react-router'
import { getProductDetails } from '@/features/products/api'

export const productDetailsLoader = ({ params }: LoaderFunctionArgs) => ({
  productDetailsPromise: getProductDetails(params.productId ?? ''),
})
