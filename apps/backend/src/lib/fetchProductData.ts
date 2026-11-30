import axios from 'axios'
import { parsers } from '../data/index.ts'

export const fetchProductData = async (url: string) => {
  const hostName = new URL(url).hostname
  const parser = Object.hasOwn(parsers, hostName)
    ? parsers[hostName]
    : undefined

  if (!parser) throw new Error(`Магазин не поддерживается: ${hostName}`)

  const response = await axios.get<string>(url)
  return {
    ...parser(response.data),
    httpStatus: response.status,
    hostName,
  }
}
