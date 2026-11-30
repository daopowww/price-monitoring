import { DatabaseSync } from 'node:sqlite'

const databaseUrl = new URL('../data/prices.sqlite', import.meta.url)

export const openDatabase = (options: { readOnly?: boolean } = {}) => {
  return new DatabaseSync(databaseUrl, options)
}
