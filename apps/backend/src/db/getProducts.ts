import type { DatabaseSync } from 'node:sqlite'

export const getProducts = (db: DatabaseSync) => {
  return db
    .prepare(
      `
    SELECT 
      id as productId, 
      name as productName, 
      brand as productBrand, 
      manufacturer_article as productArticle 
    FROM products
  `
    )
    .all()
}
