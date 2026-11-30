import {
  parseAquanet,
  parseKredstore,
  type Parser,
} from '../lib/parsers/index.ts'

export const HOSTNAMES = {
  KREDSTORE: 'kredstore.ru',
  AQUANET: 'www.aquanet.ru',
} as const

export const parsers: Record<string, Parser> = {
  [HOSTNAMES.KREDSTORE]: parseKredstore,
  [HOSTNAMES.AQUANET]: parseAquanet,
}
