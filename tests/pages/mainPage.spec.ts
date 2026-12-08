import { test, expect, Page, Locator } from '@playwright/test';
import { MainPage } from '../models/MainPage';

let mainPage: MainPage;

test.describe('Тести головної сторінки', () => {
  test.beforeEach(async ({page}) => {
    mainPage = new MainPage(page);
    await mainPage.openMainPage();
  });
test('Перевірка відображення елементів навігації хедера', async ({  }) => {
  await mainPage.checkElementsVisability(); 
});
test('Перевірка назви елементів навігації хедера', async ({  }) => {
  await mainPage.checkElementsText();   
});
test('Перевірка атрибутів href елементів навігації хедера', async ({  }) => {
  await mainPage.checkElementsHrefAttribute(); 
});
test('Перевірка перемикання лайт мода', async ({  }) => {
  await test.step('Нажати на іконку перемикання лайт мода', async () => {
    await mainPage.clickSwitchLightModeIcon();
  });  
  await test.step('Перевірка зміни значення атрибута', async () => {
    await mainPage.checkDataThemeAttributeValue();
  }); 
});
test(`Перевірка стилів зі світлою темою`, async ({}) => {
  await test.step('Встановлення світлої теми', async () => {
    await mainPage.setLightMode();
  });  
  await test.step('Скриншотна перевірка з активною світлою темою', async () => {
    await mainPage.checkLayoutWithLightMode();
  }); 
});
test(`Перевірка стилів зі темною темою`, async ({}) => {
  await test.step('Встановлення темної теми', async () => {
    await mainPage.setDarkMode();
  });  
  await test.step('Скриншотна перевірка з активною темною темою', async () => {
    await mainPage.checkLayoutWithDarkMode();
  }); 
});
})

