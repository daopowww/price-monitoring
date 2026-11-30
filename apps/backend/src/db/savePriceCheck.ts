import type { DatabaseSync } from 'node:sqlite'

export type SuccessPriceCheck = {
  productLinkId: number
  status: 'success'
  priceKopecks: number
  errorMessage: null
}

export type ErrorPriceCheck = {
  productLinkId: number
  status: 'error'
  priceKopecks: null
  errorMessage: string
}

export type PriceCheck = SuccessPriceCheck | ErrorPriceCheck

export const savePriceCheck = (db: DatabaseSync, check: PriceCheck) => {
  const insert = db.prepare(`
      INSERT INTO price_checks (product_link_id, status, price_kopecks, error_message)
      VALUES (?, ?, ?, ?)
    `)

  return insert.run(
    check.productLinkId,
    check.status,
    check.priceKopecks,
    check.errorMessage
  )
}
