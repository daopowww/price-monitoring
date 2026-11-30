import { openDatabase } from '../db/connection.ts'

const db = openDatabase()

try {
  console.table(
    db.prepare('SELECT id, url FROM product_links ORDER BY id').all()
  )
} catch (e) {
  console.error('Ошибка:', e instanceof Error ? e.message : String(e))
} finally {
  db.close()
}
