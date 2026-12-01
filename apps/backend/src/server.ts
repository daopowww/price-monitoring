import express from 'express'
import { openDatabase } from './db/connection.ts'
import { createProductsRouter } from './routes/products/index.ts'

const app = express()

const db = openDatabase()

app.use(express.json())

app.use('/api/products', createProductsRouter(db))

const port = process.env.PORT || 3000

app.get('/', async (_, res) => {
  res.status(200).json('<div>Привет как дела у тебя</div>')
})

app.listen(port, () => console.log(`Сервер запущен http://localhost:${port}`))
