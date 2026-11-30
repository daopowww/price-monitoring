import express from 'express'
import { openDatabase } from './db/connection.ts'
import { getLatestPrices } from './db/getLatestPrices.ts'
import { getHistoricalMinimum } from './db/getHistoricalMinimum.ts'

const app = express()

app.use(express.json())
const port = process.env.PORT || 3000

const db = openDatabase()

app.get('/', async (_, res) => {
  res.status(200).json('<div>Привет как дела у тебя</div>')
})

app.get('/api/products/:id/prices', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({ message: `Некорректный ID` })
  }

  const product = db.prepare('SELECT id FROM products WHERE id = ?').get(id)

  if (!product) {
    return res.status(404).json({ message: 'Продукт по ID не найден' })
  }

  const result = getLatestPrices(db, id)

  const historicalMinimum = getHistoricalMinimum(db, id)

  return res.status(200).json({ latestPrices: result, historicalMinimum })
})

app.listen(port, () => {})
