import { openDatabase } from '../db/connection.ts'
import { collectProductPrices } from '../services/collectProductPrices.ts'

const db = openDatabase()

try {
  const data = await collectProductPrices(db, 4)

  console.log(data)
} catch (e) {
  console.error(e)
} finally {
  db.close()
}
