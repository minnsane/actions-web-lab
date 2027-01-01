import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {setTimeout as sleep} from 'node:timers/promises'

const url = new URL(process.env.PAGE_URL)
const version = process.env.GITHUB_SHA.slice(0, 7)
const browser = await chromium.launch({channel: 'chrome'})
try {
  const page = await browser.newPage()
  for (let attempt = 0; attempt < 12; attempt++) {
    url.searchParams.set('build', version + '-' + attempt)
    const response = await page.goto(url.href, {waitUntil: 'load'})
    if (response.ok() && (await page.locator('footer').textContent({timeout: 5000}))?.trim() === 'BUILD · ' + version) break
    if (attempt === 11) throw new Error('Expected build ' + version)
    await sleep(5000)
  }
  for (const [name, expected] of [['증가', '1'], ['초기화', '0']]) {
    await page.getByRole('button', {name}).click()
    assert.equal(await page.locator('output').innerText(), expected)
    console.log(version, name, expected)
  }
} finally {
  await browser.close()
}
