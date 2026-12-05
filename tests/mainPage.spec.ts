import { test, expect } from '@playwright/test';

test.describe('Тести головної сторінки', () => {
  test.beforeEach(async ({page}) => {
    await page.goto('https://playwright.dev/');
    
  });

test('Перевірка відображення елементів навігації хедера', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();  
  await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Node.js' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'CLI', exact: true })).toBeVisible();
  await expect(page.getByLabel('GitHub repository')).toBeVisible();
  await expect(page.getByLabel('Discord server' )).toBeVisible();
  await expect(page.getByLabel('Switch between dark and light' )).toBeVisible();
  await expect(page.getByLabel('Search (Control+k)' )).toBeVisible();
});

test('Перевірка назви елементів навігації хедера', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toContainText('Playwright');
  await expect(page.getByRole('link', { name: 'Docs' })).toContainText('Docs');
  await expect(page.getByRole('link', { name: 'API' })).toContainText('API');
  await expect(page.getByRole('button', { name: 'Node.js' })).toContainText('Node.js');
  await expect(page.getByRole('link', { name: 'CLI', exact: true })).toContainText('CLI');
});

test('Перевірка атрибутів href елементів навігації хедера', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs/intro');
  await expect(page.getByRole('link', { name: 'API' })).toHaveAttribute('href', '/docs/api/class-playwright');
  //await expect(page.getByRole('button', { name: 'Node.js' })).toHaveAttribute('Node.js');
  await expect(page.getByRole('link', { name: 'CLI', exact: true })).toHaveAttribute('href', '/agent-cli/introduction');
  await expect(page.getByLabel('GitHub repository')).toHaveAttribute('href', 'https://github.com/microsoft/playwright');
  await expect(page.getByLabel('Discord server' )).toHaveAttribute('href', 'https://aka.ms/playwright/discord');
});

test('Перевірка перемикання лайт мода', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
  // Switch between dark and light
  await page.getByLabel('Switch between dark and light').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

});

test('Перевірка заголовка сторінки', async ({ page }) => {
//await page.goto('https://playwright.dev/');
//await page.goto('https://playwright.dev/');
await expect(page.getByRole('heading', { name: 'Playwright enables reliable' })).toBeVisible();
await expect(page.getByRole('heading', { name: 'Playwright enables reliable' })).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');

});

test('Перевірка button Get started', async ({ page }) => {

//await page.goto('https://playwright.dev/');
await expect.soft(page.getByRole('link', { name: 'Get started' })).toBeVisible();
await expect.soft(page.getByRole('link', { name: 'Get started' })).toContainText('Get started');
await expect.soft(page.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '/docs/intro');

});

})

