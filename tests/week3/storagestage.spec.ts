import test from '@playwright/test'

test('Login Storage ', async ({ page }) => {
  await page.goto('https://leaftaps.com/opentaps/control/main');
  await page.locator('//*[@id="username"]').fill('demoCSR2');
  await page.locator('//*[@id="password"]').fill('crmsfa');
  await page.locator('//body//div//input[@value="Login"]').click
  await page.context().storageState({path : 'Data/state.json'});
  await page.waitForTimeout(2000);

  
});

