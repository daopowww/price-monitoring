import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.tsx'
import { Skeleton } from '@/components/ui/skeleton.tsx'

export const ProductDetailsTableSkeleton = () => {
  const columns = Array.from({ length: 3 })
  const rows = Array.from({ length: 5 })

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((_, i) => (
            <TableHead key={i} scope="col">
              <Skeleton className="h-8" />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((_, i) => (
          <TableRow key={i}>
            {columns.map((_, i) => (
              <TableCell key={i}>
                <Skeleton className="h-8" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
