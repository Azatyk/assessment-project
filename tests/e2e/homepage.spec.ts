import { expect, test } from '@playwright/test'

test.describe('HomePage e2e flows', () => {
  test('can filter notes and open/close modal with focus return', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('searchbox', { name: 'Search' }).fill('contract')
    await expect(page.getByRole('heading', { name: /Practical contract testing/i })).toBeVisible()

    const openDetails = page.getByRole('button', { name: 'View details' }).first()
    await openDetails.click()

    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')

    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(openDetails).toBeFocused()
  })

  test('tracks seen progress and supports reset', async ({ page }) => {
    await page.goto('/')

    const heading = page.getByRole('heading', { level: 2, name: /Notes \(/ })

    await expect(heading).toContainText('0/20 seen')

    await page.waitForTimeout(1000)

    await expect(heading).not.toContainText('0/20 seen')

    await page.getByRole('button', { name: 'Reset seen' }).click()
    await expect(heading).toContainText('0/20 seen')

    await page.waitForTimeout(1000)
    await expect(heading).not.toContainText('0/20 seen')
  })

  test('supports keyboard-first modal interaction', async ({ page }) => {
    await page.goto('/')

    const firstTrigger = page.getByRole('button', { name: 'View details' }).first()
    await firstTrigger.focus()
    await page.keyboard.press('Enter')

    const closeButton = page.getByRole('button', { name: 'Close' })
    await expect(closeButton).toBeFocused()

    await page.keyboard.press('Tab')
    await expect(closeButton).toBeFocused()

    await page.keyboard.press('Shift+Tab')
    await expect(closeButton).toBeFocused()

    await page.keyboard.press('Escape')
    await expect(firstTrigger).toBeFocused()
  })
})
