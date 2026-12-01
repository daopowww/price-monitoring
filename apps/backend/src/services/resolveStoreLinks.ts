import { type ProductType } from './addProduct.ts'
import type { LinkWithStore } from '../types/index.ts'
import { storeNamesByHost } from '../data/index.ts'

export const resolveStoreLinks = (links: ProductType['links']) => {
  const linksWithStores: LinkWithStore[] = []
  const seenLinks = new Set<LinkWithStore['storeName']>()

  for (const link of links) {
    const storeName = storeNamesByHost.get(new URL(link).hostname)

    if (storeName === undefined || seenLinks.has(storeName)) return null

    seenLinks.add(storeName)
    linksWithStores.push({ link, storeName })
  }

  if (seenLinks.size !== links.length) return null

  return linksWithStores
}
