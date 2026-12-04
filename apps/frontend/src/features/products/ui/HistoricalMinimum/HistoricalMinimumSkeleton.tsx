import { Skeleton } from '@/components/ui/skeleton.tsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.tsx'

export const HistoricalMinimumSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-8" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          <Skeleton className="h-8" />
        </div>
      </CardContent>
    </Card>
  )
}
