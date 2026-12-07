import { test, expect, Page, Locator } from '@playwright/test';

interface Elements {
  locator: (page: Page) => Locator;
  name: string;
  text?: string;
  attribute?: {
    type: string;
    value: string;
  };
}

const elements: Elements[] = [
  {
    locator: (page: Page): Locator => page.getByRole('link', { name: 'Playwright logo Playwright' }),
    name: 'Playwright logo link',
    text: 'Playwright',
    attribute: {
      type: 'href',
      value: '/'
    }
  },
  {
    locator: (page: Page): Locator => page.getByRole('link', { name: 'Docs' }),
    name: 'Docs link',
    text: 'Docs',
    attribute: {
      type: 'href',
      value: '/docs/intro'
    }
  },
  {
    locator: (page: Page): Locator => page.getByRole('link', { name: 'API' }),
    name: 'API link',
    text: 'API',
    attribute: {
      type: 'href',
      value: '/docs/api/class-playwright'
    }
  },
  {
    locator: (page: Page): Locator => page.getByRole('button', { name: 'Node.js' }),
    name: 'Node.js button',
    text: 'Node.js'
  },
  {
    locator: (page: Page): Locator => page.getByRole('link', { name: 'CLI', exact: true }),
    name: 'CLI link',
    text: 'CLI',
    attribute: {
      type: 'href',
      value: '/agent-cli/introduction'
    }
  },
  {
    locator: (page: Page): Locator => page.getByLabel('GitHub repository'),
    name: 'GitHub icon',
    attribute: {
      type: 'href',
      value: 'https://github.com/microsoft/playwright'
    }
  },
  {
    locator: (page: Page): Locator => page.getByLabel('Discord server' ),
    name: 'Discord icon',
    attribute: {
      type: 'href',
      value: 'https://aka.ms/playwright/discord'
    }
  },
  {
    locator: (page: Page): Locator => page.getByLabel('Switch between dark and light' ),
    name: 'Lightmode icon'
  },                
  {
    locator: (page: Page): Locator => page.getByLabel('Search (Control+k)' ),
      name: 'Search input'
  },     // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  {
    locator: (page: Page): Locator => 
      page.getByRole('heading', { name: 'Playwright enables reliable' }),
      name: 'Title',
      text: 'Playwright enables reliable web automation for testing, scripting, and AI agents.'
  },
  {
    locator: (page: Page): Locator => page.getByRole('link', { name: 'Get started' }),
    name: 'Get started button',
    text: 'Get started',
    attribute: {
      type: 'href',
      value: '/docs/intro'
    }
  }
];

test.describe('Тести головної сторінки', () => {
  test.beforeEach(async ({page}) => {
    await page.goto('https://playwright.dev/');
    
  });

test('Перевірка відображення елементів навігації хедера', async ({ page }) => {
  
  elements.forEach(({ locator, name }) => {
    test.step(`Перевірка відображення елемента ${name}`, async () => {
      await expect.soft(locator(page)).toBeVisible(); 
    });
  });

});

test('Перевірка назви елементів навігації хедера', async ({ page }) => {
  elements.forEach(({locator, name, text})=> {
    if (text) {
    test.step(`Перевірка назви елемента ${name}`, async() =>{
      await expect(locator(page)).toContainText(text);
    });
    }
  });  
});

// 1:08:28
test('Перевірка атрибутів href елементів навігації хедера', async ({ page }) => {
  elements.forEach(({locator, name, attribute})=> {
    if (attribute) {
      test.step(`Перевірка атрибутів href елемента ${name}`, async() =>{
        await expect(locator(page)).toHaveAttribute(attribute?.type, attribute?.value);      //toContainText(text);
      });
    }
  }); 
  //await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toHaveAttribute('href', '/');
  //await expect(page.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs/intro');
  //await expect(page.getByRole('link', { name: 'API' })).toHaveAttribute('href', '/docs/api/class-playwright');
  //await expect(page.getByRole('link', { name: 'CLI', exact: true })).toHaveAttribute('href', '/agent-cli/introduction');
  //await expect(page.getByLabel('GitHub repository')).toHaveAttribute('href', 'https://github.com/microsoft/playwright');
  //await expect(page.getByLabel('Discord server' )).toHaveAttribute('href', 'https://aka.ms/playwright/discord');
});

test('Перевірка перемикання лайт мода', async ({ page }) => {
  // Switch between dark and light
  await page.getByLabel('Switch between dark and light').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

});

//test('Перевірка заголовка сторінки', async ({ page }) => {
//await expect(page.getByRole('heading', { name: 'Playwright enables reliable' })).toBeVisible();
//await expect(page.getByRole('heading', { name: 'Playwright enables reliable' })).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');
//});

//test('Перевірка button Get started', async ({ page }) => {
//await expect.soft(page.getByRole('link', { name: 'Get started' })).toBeVisible();
//await expect.soft(page.getByRole('link', { name: 'Get started' })).toContainText('Get started');
//await expect.soft(page.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '/docs/intro');
//});

})

