import { AxiosError } from 'axios'
import process from 'node:process'
import { fetchProductData } from '../lib/fetchProductData.ts'

const args = process.argv.slice(2)
const defaultValue = 'http://localhost:3000/'

export const checkPrice = async (url: string = defaultValue) => {
  try {
    const data = await fetchProductData(url)

    console.log('Статус', data.httpStatus, data.hostName)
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
