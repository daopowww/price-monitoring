import type { DatabaseSync } from 'node:sqlite'

export const getProducts = (db: DatabaseSync) => {
  return db
    .prepare(
      `
    SELECT id, name, brand, manufacturer_article as article FROM products
  `
    )
    .all()
}
