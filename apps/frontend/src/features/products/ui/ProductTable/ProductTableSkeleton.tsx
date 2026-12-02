import {
  Table,
  TableRow,
  TableHeader,
  TableBody,
} from '@/components/ui/table.tsx'
import { Skeleton } from '@/components/ui/skeleton.tsx'

export const ProductTableSkeleton = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <Skeleton className="h-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 5 }).map((_, i) => (
          <TableRow key={i}>
            <Skeleton className="h-10" />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
