import express, { type RequestHandler } from 'express'
import { getLatestPrices } from '../../db/getLatestPrices.ts'
import { getHistoricalMinimum } from '../../db/getHistoricalMinimum.ts'
import { collectProductPrices } from '../../services/collectProductPrices.ts'
import type { DatabaseSync } from 'node:sqlite'
import { requireProduct } from '../../http/middleware/index.ts'

export const createProductsRouter = (db: DatabaseSync) => {
  const productsRouter = express.Router()
  const checkProduct = requireProduct(db)

  productsRouter.get('/:id/prices', checkProduct, getPricesHandler(db))
  productsRouter.post('/:id/collect', checkProduct, collectPricesHandler(db))

  return productsRouter
}

const getPricesHandler =
  (db: DatabaseSync): RequestHandler =>
  (_, res) => {
    const id = res.locals.productId

    const result = getLatestPrices(db, id)

    const historicalMinimum = getHistoricalMinimum(db, id)

    return res.status(200).json({ latestPrices: result, historicalMinimum })
  }

const collectPricesHandler =
  (db: DatabaseSync): RequestHandler =>
  async (_, res) => {
    const id = res.locals.productId

    try {
      const attempts = await collectProductPrices(db, id)

      if (attempts && attempts.length === 0)
        return res
          .status(200)
          .json({ message: 'У товара не обнаружено ссылок' })

      const message = attempts
        .map(({ check, storeName }) => `${storeName}: ${check.status}`)
        .join(', ')

      return res.status(200).json({ message })
    } catch (error) {
      console.log(error)

      if (error instanceof Error) {
        return res
          .status(500)
          .json({ message: 'Не удалось завершить сбор цен' })
      }
      return res.status(500).json({ message: 'Неизвестная ошибка сервера' })
    }
  }
