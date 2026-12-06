import { createBrowserRouter } from 'react-router'
import { ProductLayout } from '@/features/products/layouts'
import {
  collectProductAction,
  productDetailsLoader,
  ProductDetailsPage,
  productLoader,
  ProductPage,
} from '@/features/products/pages'
import { ProductDetailsError } from '@/features/products/ui/ProductDetailsContent'
import { addProductAction } from '@/features/products/pages/actions/addProductAction.ts'

export const router = createBrowserRouter([
  {
    path: '/products',
    element: <ProductLayout />,
    children: [
      {
        index: true,
        element: <ProductPage />,
        loader: productLoader,
        action: addProductAction,
      },
      {
        path: ':productId',
        element: <ProductDetailsPage />,
        loader: productDetailsLoader,
        action: collectProductAction,
        errorElement: <ProductDetailsError />,
      },
    ],
  },
  {
    path: '*',
    loader: () => navigation.navigate('/products'),
  },
])
