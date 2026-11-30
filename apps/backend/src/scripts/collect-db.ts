import { openDatabase } from '../db/connection.ts'
import { collectPrice } from '../services/collectPrice.ts'

const db = openDatabase()

try {
  const data = await collectPrice(db, 4)

  console.log(data)
} catch (e) {
  console.error(e)
} finally {
  db.close()
}
