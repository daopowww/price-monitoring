import type { RequestHandler } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { findProductById } from '../../db/findProductById.ts'

export const requireProduct =
  (db: DatabaseSync): RequestHandler =>
  (req, res, next) => {
    const id = Number(req.params.id)

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({ message: `Некорректный ID` })
    }

    const product = findProductById(db, id)

    if (!product) {
      return res.status(404).json({ message: 'Продукт по ID не найден' })
    }

    res.locals.productId = id

    next()
  }
