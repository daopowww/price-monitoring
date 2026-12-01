import type { DatabaseSync } from 'node:sqlite'

export const insertLink = (db: DatabaseSync) => {
  return db.prepare(`
    INSERT INTO product_links(product_id, store_id, url)
    VALUES (?, ?, ?);
`)
}
