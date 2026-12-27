import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, statSync } from 'node:fs'

function checkFile(file) {
  const info = statSync(file)
  assert(info.isFile() && info.size > 0, 'Missing or empty asset ' + file)
}

const selected = readFileSync('homepage.txt', 'utf8').trim()
assert.equal(
  readFileSync('index.html', 'utf8'),
  readFileSync(selected + '.html', 'utf8'),
)
for (const theme of ['veil', 'folio', 'surge']) {
  const html = readFileSync(theme + '.html', 'utf8')
  assert.match(html, /<video [^>]*src="assets\/video\/soulgraft.mp4"/)
  assert.match(html, /class="trailer"/)
  assert.match(html, /<h1>/)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
  assert.equal(ids.length, new Set(ids).size, 'Duplicate HTML id in ' + theme)
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('#'))
      assert(ids.includes(url.slice(1)), 'Missing target ' + url)
    else if (!/^(https:|mailto:)/.test(url)) checkFile(url)
  }
  for (const [, urls] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const entry of urls.split(',')) checkFile(entry.trim().split(' ')[0])
  }
}
for (const [, url] of readFileSync('site.css', 'utf8').matchAll(
  /url\(['"]?([^'")]+)['"]?\)/g,
)) {
  checkFile(url)
}
execFileSync('unzip', ['-tq', 'assets/SoulGraft-press-kit.zip'])
console.log(
  'All three designs, section links, files and press archive checked.',
)
