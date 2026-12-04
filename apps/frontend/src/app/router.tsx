import { createBrowserRouter } from 'react-router'
import { ProductLayout } from '@/features/products/layouts'
import {
  productDetailsLoader,
  ProductDetailsPage,
  productLoader,
  ProductPage,
} from '@/features/products/pages'

export const router = createBrowserRouter([
  {
    path: '/products',
    element: <ProductLayout />,
    children: [
      {
        index: true,
        element: <ProductPage />,
        loader: productLoader,
      },
      {
        path: ':productId',
        element: <ProductDetailsPage />,
        loader: productDetailsLoader,
      },
    ],
  },
  {
    path: '*',
    loader: () => navigation.navigate('/products'),
  },
])
