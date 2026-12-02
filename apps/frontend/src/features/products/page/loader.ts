import { getProducts } from '@/features/products/api/getProducts.ts'

export const productPageLoader = () => ({ productData: getProducts() })
