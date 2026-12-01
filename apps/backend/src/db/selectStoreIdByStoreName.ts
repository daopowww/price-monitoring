import type { DatabaseSync } from 'node:sqlite'

export const selectStoreIdByStoreName = (db: DatabaseSync) => {
  return db.prepare(`
    SELECT stores.id FROM stores WHERE stores.name = ?
  `)
}
