import axios, { AxiosError } from 'axios'
import process from 'node:process'
import * as cheerio from 'cheerio'

const args = process.argv.slice(2)
const defaultValue = 'http://localhost:3000/'

export const checkPrice = async (url: string = defaultValue) => {
  try {
    const response = await axios.get(url)

    console.log('Статус', response.status)

    const $ = cheerio.load(response.data)

    console.log('Артикул:', $('span.article__value').text().trim())
    console.log(
      'Цена:',
      $('.sticky-sidebar-custom span.price_value').text().trim()
    )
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
