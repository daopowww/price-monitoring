import { createBrowserRouter } from 'react-router'
import { ProductPage } from '@/features/products/page/ProductPage.tsx'
import { productPageLoader } from '@/features/products/page/loader.ts'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProductPage />,
    loader: productPageLoader,
  },
])
