import axios, { AxiosError } from 'axios'
import process from 'node:process'
import { parsers } from '../data/index.ts'

const args = process.argv.slice(2)
const defaultValue = 'http://localhost:3000/'

export const checkPrice = async (url: string = defaultValue) => {
  const hostName = new URL(url).hostname
  const parser = Object.hasOwn(parsers, hostName)
    ? parsers[hostName]
    : undefined

  if (!parser) return console.error(`Неверный URД: ${hostName}`)

  try {
    const response = await axios.get<string>(url)
    const data = parser(response.data)

    console.log('Статус', response.status, hostName)
    console.log('Артикул:', data.article)
    console.log('Цена в копейках:', data.priceKopecks)
  } catch (err) {
    if (err instanceof AxiosError) {
      return console.error(err.status, err.message)
    } else if (err instanceof Error) {
      return console.error(err.message)
    }

    return console.log('Ошибка')
  }
}

await checkPrice(args[0])
