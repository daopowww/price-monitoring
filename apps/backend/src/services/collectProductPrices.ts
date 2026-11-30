import type { DatabaseSync } from 'node:sqlite'
import { collectPrice } from './collectPrice.ts'
import { findProductById } from '../db/findProductById.ts'

export const collectProductPrices = async (
  db: DatabaseSync,
  productId: number
) => {
  if (!Number.isSafeInteger(productId) || productId <= 0) {
    throw new Error('ID товара должен быть положительным целым числом')
  }

  const product = findProductById(db, productId)

  if (!product) {
    throw new Error(`Товар с ID ${productId} не найден`)
  }

  const links = db
    .prepare(
      `
      SELECT pl.id, s.name AS storeName
      FROM product_links AS pl
             JOIN stores AS s ON s.id = pl.store_id
      WHERE pl.product_id = ?
      ORDER BY pl.id
    `
    )
    .all(productId)

  const results = []

  for (const { id, storeName } of links) {
    if (typeof id !== 'number') {
      throw new Error('Некорректный ID ссылки в базе')
    }

    const result = await collectPrice(db, id)
    results.push({ ...result, id, storeName })
  }

  return results
}
