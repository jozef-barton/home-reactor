import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const skill = readFileSync('skills/home-reactor/SKILL.md', 'utf8').replaceAll('\r\n', '\n')
assert.match(skill, /^---\nname: home-reactor\ndescription: .+\n---\n/)

// Exercise the recipe without editing the user's renderer/pages.ts or built module.
const server = await createServer({
  server: { host: '127.0.0.1', open: false },
  plugins: [{
    name: 'skill-garden-example',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/renderer/pages.ts')) return code + "\nimport '../examples/garden'\n"
    }
  }]
})
try {
  await server.listen()
  const browser = await chromium.launch()
  try {
    for (const [width, path] of [[390, 'light?member#dark'], [1440, 'light']]) {
      const page = await browser.newPage({ viewport: { width, height: 844 } })
      page.setDefaultTimeout(10000)
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      await page.goto(server.resolvedUrls.local[0] + path)
      await page.getByRole('heading', { name: 'Garden' }).waitFor()
      await page.getByRole('switch', { name: 'Patio lights' }).waitFor()
      assert.equal(await page.evaluate(() => window.calls.some(Array.isArray)), false)
      await page.getByRole('button', { name: 'Open original' }).first().press('Enter')
      await page.getByText('Original page', { exact: true }).waitFor()
      assert.deepEqual(errors, [])
      await page.close()
    }
    console.log('Garden override passed: narrow member, desktop admin, no service on mount, keyboard recovery')
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
