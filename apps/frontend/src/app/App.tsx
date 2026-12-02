import { RouterProvider } from 'react-router'
import { router } from '@/app/router.tsx'

export const App = () => {
  return <RouterProvider router={router} />
}
