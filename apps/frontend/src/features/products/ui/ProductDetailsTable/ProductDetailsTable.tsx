import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import type { ProductDetailsType } from '@/features/products/types'
import { formatCheckedAt, formatPrice } from '@/features/products/utils'

type ProductDetailsTableProps = {
  latestPrices: ProductDetailsType['latestPrices']
}

export const ProductDetailsTable = ({
  latestPrices,
}: ProductDetailsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Магазин</TableHead>
          <TableHead scope="col">Цена</TableHead>
          <TableHead scope="col">Дата проверки</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {latestPrices.map(({ storeName, priceKopecks, checkedAt }) => (
          <TableRow key={storeName}>
            <TableCell>{storeName}</TableCell>
            <TableCell>
              {priceKopecks === null ? 'Нет данных' : formatPrice(priceKopecks)}
            </TableCell>
            <TableCell>{formatCheckedAt(checkedAt)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
