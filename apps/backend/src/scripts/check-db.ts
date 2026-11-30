import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync(new URL('../data/prices.sqlite', import.meta.url), {
  readOnly: true,
})

console.table(db.prepare('SELECT id, url FROM product_links ORDER BY id').all())

db.close()
