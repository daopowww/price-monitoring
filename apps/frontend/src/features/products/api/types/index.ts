import { z } from 'zod'
import type { productSchema } from '@price-monitoring/packages/contracts'

export type ProductType = z.infer<typeof productSchema>
