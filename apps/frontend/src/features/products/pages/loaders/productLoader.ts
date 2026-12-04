import { getProducts } from '@/features/products/api/getProducts.ts'

export const productLoader = () => ({ productData: getProducts() })
