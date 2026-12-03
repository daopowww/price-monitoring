import type { ProductType } from '@/features/products/api/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'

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
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.productId}>
            <TableCell>{product.productName ?? '-'}</TableCell>
            <TableCell>{product.productBrand}</TableCell>
            <TableCell>{product.productArticle ?? '-'}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
