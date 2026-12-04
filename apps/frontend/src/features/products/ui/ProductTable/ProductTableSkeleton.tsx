import {
  Table,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
} from '@/components/ui/table.tsx'
import { Skeleton } from '@/components/ui/skeleton.tsx'

export const ProductTableSkeleton = () => {
  const columns = Array.from({ length: 4 })

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((_, i) => (
            <TableHead key={i}>
              <Skeleton className="h-9" />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 5 }).map((_, i) => (
          <TableRow key={i}>
            {columns.map((_, i) => (
              <TableCell key={i}>
                <Skeleton className="h-9" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
