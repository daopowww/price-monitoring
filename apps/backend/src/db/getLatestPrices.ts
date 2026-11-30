import type { DatabaseSync } from 'node:sqlite'

export const getLatestPrices = (db: DatabaseSync, productId: number) => {
  return db
    .prepare(
      `
      SELECT store.name AS storeName, latest.price_kopecks AS priceKopecks, latest.checked_at AS checkedAt
      FROM product_links AS link
      JOIN stores AS store ON store.id = link.store_id
      LEFT JOIN price_checks AS latest ON latest.id = (
        SELECT attempt.id
        FROM price_checks AS attempt
        WHERE attempt.product_link_id = link.id
          AND attempt.status = 'success'
        ORDER BY attempt.checked_at DESC, attempt.id DESC
        LIMIT 1
      )
      WHERE link.product_id = ?
      ORDER BY link.id
      `
    )
    .all(productId)
}
