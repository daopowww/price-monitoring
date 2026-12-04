import { RouterProvider } from 'react-router'
import { router } from '@/app/router.tsx'
import { Toaster } from '@/components/ui/toast.tsx'

export const App = () => {
  return (
    <Toaster>
      <RouterProvider router={router} />
    </Toaster>
  )
}
