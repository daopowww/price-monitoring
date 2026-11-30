import type { DatabaseSync } from 'node:sqlite'

export const getHistoricalMinimum = (db: DatabaseSync, productId: number) => {
  return (
    db
      .prepare(
        `
    SELECT
      pc.price_kopecks as priceKopecks,
      s.name AS storeName,
      pc.checked_at as checkedAt
    FROM price_checks AS pc
      JOIN product_links AS pl ON pl.id = pc.product_link_id
      JOIN stores AS s ON s.id = pl.store_id
    WHERE pl.product_id = ?
      AND pc.status = 'success'
    ORDER BY pc.price_kopecks ASC, pc.id ASC
    LIMIT 1;
  `
      )
      .get(productId) ?? null
  )
}
