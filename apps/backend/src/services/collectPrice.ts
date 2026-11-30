import type { DatabaseSync } from 'node:sqlite'
import { type PriceCheck, savePriceCheck } from '../db/savePriceCheck.ts'
import { fetchProductData } from '../lib/fetchProductData.ts'

export const collectPrice = async (db: DatabaseSync, linkId: number) => {
  const link = db
    .prepare(
      `
      SELECT link.url, product.manufacturer_article AS expected_article
      FROM product_links AS link
      JOIN products AS product ON product.id = link.product_id
      WHERE link.id = ?
    `
    )
    .get(linkId)

  const url = link?.url
  if (typeof url !== 'string') {
    throw new Error(`Ссылка с ID ${linkId} не найдена`)
  }

  const expectedArticle =
    typeof link?.expected_article === 'string'
      ? link.expected_article.trim()
      : ''

  let check: PriceCheck

  try {
    const productData = await fetchProductData(url)

    if (expectedArticle && productData.article !== expectedArticle) {
      throw new Error(
        `Ожидался артикул ${expectedArticle}, получен ${productData.article}`
      )
    }

    check = {
      productLinkId: linkId,
      status: 'success',
      priceKopecks: productData.priceKopecks,
      errorMessage: null,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)

    check = {
      productLinkId: linkId,
      status: 'error',
      priceKopecks: null,
      errorMessage: message.trim() || 'Не удалось собрать цену',
    }
  }

  const result = savePriceCheck(db, check)
  return { check, result }
}
