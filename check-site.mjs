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
  assert.equal(html.match(/data-cf-beacon=/g)?.length, 1, page)
}

for (const [page, last] of [['index', 'Data engineering'], ['ja', 'データ基盤の構築']]) {
  const html = readFileSync(`dist/${page}.html`, 'utf8')
  const services = html.split('id="portfolio"')[0]
  const headings = [...services.matchAll(/<h3>(.*?)<\/h3>/g)]
  assert.equal(headings.length, 4)
  assert.equal(headings.at(-1)[1], last)
}
