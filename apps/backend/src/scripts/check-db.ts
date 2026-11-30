import { openDatabase } from '../db/connection.ts'
import { getLatestPrices } from '../db/getLatestPrices.ts'

const db = openDatabase({ readOnly: true })

try {
  console.table(
    db.prepare('SELECT id, url FROM product_links ORDER BY id').all()
  )
  console.log('Последние цены товара 1')
  console.table(getLatestPrices(db, 1))
} catch (e) {
  console.error('Ошибка:', e instanceof Error ? e.message : String(e))
} finally {
  db.close()
}
