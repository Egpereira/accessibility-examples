import { expect, type Page, test } from '@playwright/test'

/** Presses Tab until the element has focus, as a keyboard user would reach it. */
const tabTo = async (page: Page, name: string | RegExp, role: 'button' | 'link' | 'radio') => {
  const target = page.getByRole(role, { name, exact: true }).first()
  for (let presses = 0; presses < 40; presses++) {
    await page.keyboard.press('Tab')
    if (await target.evaluate((element) => element === document.activeElement)) return target
  }
  throw new Error(`Tab never reached the ${role} ${name}`)
}

test.describe('language menu', () => {
  test('switches language and keeps the current page', async ({ page }) => {
    await page.goto('/elements/link/')

    await tabTo(page, /Switch language/, 'button')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('link', { name: 'Português brasileiro' })).toBeVisible()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Português brasileiro' })).toBeFocused()
    await page.keyboard.press('Enter')

    await expect(page).toHaveURL('/pt-br/elements/link/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  })

  test('closes on Escape and returns focus to its button', async ({ page }) => {
    await page.goto('/elements/link/')
    const button = await tabTo(page, /Switch language/, 'button')

    await page.keyboard.press('Enter')
    await expect(page.getByRole('link', { name: 'English' })).toBeVisible()
    await page.keyboard.press('Escape')

    await expect(page.getByRole('link', { name: 'English' })).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('closes when focus leaves it', async ({ page }) => {
    await page.goto('/elements/link/')
    await tabTo(page, /Switch language/, 'button')

    await page.keyboard.press('Enter')
    for (let presses = 0; presses < 3; presses++) await page.keyboard.press('Tab')

    await expect(page.getByRole('link', { name: 'English' })).toBeHidden()
  })
})

test.describe('theme toggle', () => {
  test.use({ colorScheme: 'light' })

  test('switches the theme and keeps it on other pages and after a reload', async ({ page }) => {
    await page.goto('/elements/link/')

    await tabTo(page, 'Activate dark mode', 'button')
    await page.keyboard.press('Enter')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.getByRole('button', { name: 'Activate light mode' })).toBeFocused()

    await page.goto('/pt-br/semantic-html/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.getByRole('button', { name: 'Ativar modo claro' })).toBeVisible()

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('body')).toHaveCSS('background-color', /oklch\(0\.1/)
  })

  test("follows the OS again once the OS's theme is chosen", async ({ page }) => {
    await page.goto('/')
    const toggle = await tabTo(page, 'Activate dark mode', 'button')

    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')

    await expect(page.locator('html')).not.toHaveAttribute('data-theme')
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull()
    await expect(toggle).toHaveAccessibleName('Activate dark mode')
  })
})

test.describe('star rating', () => {
  const filledStars = (page: Page) => page.locator('svg.lucide-star[fill="currentColor"]')

  test('can be rated with the keyboard', async ({ page }) => {
    await page.goto('/recipe/cookies-1/')

    await tabTo(page, '1', 'radio')
    await page.keyboard.press('Space')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')

    await expect(page.getByRole('radio', { name: '3' })).toBeChecked()
    await expect(page.getByRole('radio', { name: '3' })).toBeFocused()
    await expect(filledStars(page)).toHaveCount(3)
  })

  test('the inaccessible rating cannot be reached with the keyboard', async ({ page }) => {
    await page.goto('/recipe/cookies-2/')
    const stars = page.locator('astro-island .item')
    await expect(stars).toHaveCount(5)

    for (let presses = 0; presses < 20; presses++) {
      await page.keyboard.press('Tab')
      const inRating = await page.evaluate(() => !!document.activeElement?.closest('astro-island'))
      expect(inRating).toBe(false)
    }

    await stars.nth(1).click()
    await expect(filledStars(page)).toHaveCount(2)
  })
})
