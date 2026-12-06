import type { ProductType } from '@/features/products/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import { Link } from 'react-router'

type ProductTableProps = {
  products: ProductType[]
}

export const ProductTable = ({ products }: ProductTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Название товара</TableHead>
          <TableHead>Название бренда</TableHead>
          <TableHead>Артикул товара</TableHead>
          <TableHead>Подробнее</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.productId}>
            <TableCell>{product.productName ?? '-'}</TableCell>
            <TableCell>{product.productBrand}</TableCell>
            <TableCell>{product.productArticle ?? '-'}</TableCell>
            <TableCell>
              <Link to={`/products/${product.productId}`}>Цены</Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
