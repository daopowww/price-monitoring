export type Parser = (html: string) => {
  article: string
  priceKopecks: number
}

export const readSingleText = (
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
