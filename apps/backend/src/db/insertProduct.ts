import type { DatabaseSync } from 'node:sqlite'

export const insertProduct = (db: DatabaseSync) => {
  return db.prepare(`
    INSERT INTO products (name, brand, manufacturer_article)
    VALUES (?, ?, ?)
    RETURNING id;
  `)
}
