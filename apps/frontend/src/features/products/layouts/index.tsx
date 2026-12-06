import { Card, CardHeader, CardTitle } from '@/components/ui/card.tsx'
import { Outlet, useLocation } from 'react-router'

export const ProductLayout = () => {
  const { pathname } = useLocation()

  const title = pathname === '/products' ? 'Товары' : 'Подробности о товаре'

  return (
    <div className="flex flex-col p-8">
      <header>
        <Card>
          <CardHeader>
            <CardTitle>
              <h1 className="text-4xl">{title}</h1>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>
      <Outlet />
    </div>
  )
}
