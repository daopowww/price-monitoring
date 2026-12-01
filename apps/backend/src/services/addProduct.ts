import { z } from 'zod'
import type { DatabaseSync } from 'node:sqlite'
import type { createProductSchema } from '@price-monitoring/packages/contracts'
import { insertProduct } from '../db/insertProduct.ts'
import { insertLink } from '../db/insertLink.ts'
import { selectStoreIdByStoreName } from '../db/selectStoreIdByStoreName.ts'
import type { LinkWithStore } from '../types/index.ts'

export type ProductType = z.infer<typeof createProductSchema>

export const addProduct = (
  db: DatabaseSync,
  { name, brand, article }: ProductType,
  links: LinkWithStore[]
) => {
  db.exec('BEGIN')

  try {
    const productId = insertProduct(db).get(name, brand, article)?.id

    if (typeof productId !== 'number')
      throw new Error('Ошибка добавления продукта')

    const linksToInsert = resolveProductLinks(db, links)

    for (const { storeId, link } of linksToInsert) {
      insertLink(db).get(productId, storeId, link)
    }

    db.exec('COMMIT')

    return productId
  } catch (error) {
    if (db.isTransaction) db.exec('ROLLBACK')

    throw error
  }
}

const resolveProductLinks = (db: DatabaseSync, links: LinkWithStore[]) => {
  const findStore = selectStoreIdByStoreName(db)

  return links.map(({ link, storeName }) => {
    const storeId = findStore.get(storeName)?.id

    if (typeof storeId !== 'number') {
      throw new Error(`Магазин ${storeName} не найден в базе`)
    }

    return { storeId, link }
  })
}
