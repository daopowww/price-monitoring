import * as cheerio from 'cheerio'
import { parsePriceToKopecks, type Parser, readSingleText } from './shared.ts'

export const parseAquanet: Parser = (html) => {
  const $ = cheerio.load(html)

  const articleRows = $(
    'div.new-product__parameters-options div.new-product__stats div.new-product__stat'
  ).filter(function () {
    return $('span.new-product__stat-name', this).text().trim() === 'Артикул'
  })

  if (articleRows.length !== 1) {
    throw new Error(
      `Ожидалась одна строка Артикул, а найдено ${articleRows.length}`
    )
  }

  const article = readSingleText(
    articleRows.find('span.new-product__stat-value'),
    'Артикул'
  )
  const price = readSingleText(
    $('div.product-main-payment-price-current'),
    'Цена'
  )

  return { article, priceKopecks: parsePriceToKopecks(price) }
}
