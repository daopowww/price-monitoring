import { openDatabase } from '../db/connection.ts'
import { savePriceCheck, type SuccessPriceCheck } from '../db/savePriceCheck.ts'

const db = openDatabase()

const successCheck: SuccessPriceCheck = {
  errorMessage: null,
  priceKopecks: 400000,
  productLinkId: 1,
  status: 'success',
}

try {
  const result = savePriceCheck(db, successCheck)
  console.log(result)
} catch (e) {
  console.error('Ошибка:', e instanceof Error ? e.message : String(e))
} finally {
  db.close()
}
