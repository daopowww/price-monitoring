import * as cheerio from 'cheerio'

export type Parser = (html: string) => {
  article: string
  priceKopecks: number
}

const readSingleText = (
  elements: { length: number; text(): string },
  field: string
) => {
  if (elements.length !== 1) {
    throw new Error(
      `Ожидался один элемент поля «${field}», найдено ${elements.length}`
    )
  }

  const value = elements.text().trim()
  if (!value) {
    throw new Error(`Поле ${field} пустое`)
  }

  return value
}

export const parseKredstore: Parser = (html) => {
  const $ = cheerio.load(html)
  const article = readSingleText($('span.article__value'), 'Артикул')
  const price = readSingleText(
    $('.sticky-sidebar-custom span.price_value'),
    'Цена'
  )

  return { article, priceKopecks: parsePriceToKopecks(price) }
}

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

export const parsePriceToKopecks = (price: string): number => {
  const match = /^(\d+|\d{1,3}(?:\s+\d{3})+)(?:[,.](\d{1,2}))?\s*₽?$/.exec(
    price.trim()
  )
  if (!match) {
    throw new Error(`Неверный формат цены ${price}`)
  }

  const [, rubles, fraction = ''] = match
  const priceKopecks =
    Number(rubles.replace(/\s+/g, '')) * 100 + Number(fraction.padEnd(2, '0'))

  if (!Number.isSafeInteger(priceKopecks)) {
    throw new Error('Цена выходит за допустимый диапазон')
  }

  return priceKopecks
}
