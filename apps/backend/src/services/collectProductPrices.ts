import type { DatabaseSync } from 'node:sqlite'
import { collectPrice } from './collectPrice.ts'

export const collectProductPrices = async (
  db: DatabaseSync,
  productId: number
) => {
  if (!Number.isSafeInteger(productId) || productId <= 0) {
    throw new Error('ID товара должен быть положительным целым числом')
  }

  const product = db
    .prepare('SELECT id FROM products WHERE id = ?')
    .get(productId)

  if (!product) {
    throw new Error(`Товар с ID ${productId} не найден`)
  }

  const links = db
    .prepare(
      `
    SELECT id
    FROM product_links
    WHERE product_id = ?
    ORDER BY id
  `
    )
    .all(productId)

  const results = []

  for (const { id } of links) {
    if (typeof id !== 'number') {
      throw new Error('Некорректный ID ссылки в базе')
    }

    const result = await collectPrice(db, id)
    results.push(result)
  }

  return results
}
