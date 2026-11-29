import * as cheerio from 'cheerio'

export type Parser = (nodes: string) => { article: string; price: string }

export const parseKredstore: Parser = (nodes) => {
  const $ = cheerio.load(nodes)

  return {
    article: $('span.article__value').text().trim(),
    price: $('.sticky-sidebar-custom span.price_value').text().trim(),
  }
}

export const parseAquanet: Parser = (nodes) => {
  const $ = cheerio.load(nodes)

  const article = $(
    'div.new-product__parameters-options div.new-product__stats div.new-product__stat'
  )
    .filter(function () {
      return $('span.new-product__stat-name', this).text().trim() === 'Артикул'
    })
    .find('span.new-product__stat-value')
    .text()
    .trim()

  return {
    article,
    price: $('div.product-main-payment-price-current').text().trim(),
  }
}
