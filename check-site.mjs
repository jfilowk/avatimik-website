import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

for (const [page, lang, alternate] of [
  ['index', 'en', '/ja'], ['ja', 'ja', '/'],
  ['legal', 'en', '/ja/legal'], ['ja/legal', 'ja', '/legal'],
]) {
  const html = readFileSync(`dist/${page}.html`, 'utf8')
  assert.ok(html.includes(`<html lang="${lang}">`), page)
  assert.ok(html.includes(`href="${alternate}" lang="${lang === 'en' ? 'ja' : 'en'}"`), page)
  assert.ok(html.includes('mailto:info@avatimik.com'), page)
}
