import express from 'express'
import { openDatabase } from './db/connection.ts'
import { getLatestPrices } from './db/getLatestPrices.ts'
import { getHistoricalMinimum } from './db/getHistoricalMinimum.ts'
import { collectProductPrices } from './services/collectProductPrices.ts'
import { requireProduct } from './http/middleware/index.ts'

const app = express()

const db = openDatabase()

app.use('/api/products/:id', requireProduct(db))
const port = process.env.PORT || 3000

app.get('/', async (_, res) => {
  res.status(200).json('<div>Привет как дела у тебя</div>')
})

app.get('/api/products/:id/prices', async (_, res) => {
  const id = res.locals.productId

  const result = getLatestPrices(db, id)

  const historicalMinimum = getHistoricalMinimum(db, id)

  return res.status(200).json({ latestPrices: result, historicalMinimum })
})

app.post('/api/products/:id/collect', async (_, res) => {
  const id = res.locals.productId

  try {
    const attempts = await collectProductPrices(db, id)

    if (attempts && attempts.length === 0)
      return res.status(200).json({ message: 'У товара не обнаружено ссылок' })

    const message = attempts
      .map(({ check, storeName }) => `${storeName}: ${check.status}`)
      .join(', ')

    return res.status(200).json({ message })
  } catch (error) {
    console.log(error)

    if (error instanceof Error) {
      return res.status(500).json({ message: 'Не удалось завершить сбор цен' })
    }
    return res.status(500).json({ message: 'Неизвестная ошибка сервера' })
  }
})

app.listen(port, () => {})
