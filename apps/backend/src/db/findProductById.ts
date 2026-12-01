import type { DatabaseSync } from 'node:sqlite'

export const findProductById = (db: DatabaseSync, id: number) => {
  return db.prepare('SELECT id FROM products WHERE id = ?').get(id)
}
