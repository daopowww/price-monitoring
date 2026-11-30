import * as cheerio from 'cheerio'
import { parsePriceToKopecks, type Parser, readSingleText } from './shared.ts'

export const parseKredstore: Parser = (html) => {
  const $ = cheerio.load(html)
  const article = readSingleText($('span.article__value'), 'Артикул')
  const price = readSingleText(
    $('.sticky-sidebar-custom span.price_value'),
    'Цена'
  )

  return { article, priceKopecks: parsePriceToKopecks(price) }
}
