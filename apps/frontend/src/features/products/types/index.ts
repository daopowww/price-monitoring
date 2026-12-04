import { z } from 'zod'
import {
  type productSchema,
  responseProductDetailsSchema,
} from '@price-monitoring/packages/contracts'

export type ProductType = z.infer<typeof productSchema>

export type ProductDetailsType = z.infer<typeof responseProductDetailsSchema>
