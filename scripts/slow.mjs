// Pour les essais de Noctae : rapide avec zod 3, plus d'une minute avec zod 4 (délai dépassé seulement après la mise à jour).
import { readFileSync } from 'node:fs'
import { setTimeout } from 'node:timers/promises'

const { version } = JSON.parse(readFileSync('node_modules/zod/package.json', 'utf8'))
if (!version.startsWith('3.')) {
  await setTimeout(120_000)
}
