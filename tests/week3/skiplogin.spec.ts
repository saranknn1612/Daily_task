import test from '@playwright/test';

test.use({storageState: 'Data/state.json'});

test('skiplogin', async ({ page }) => {
  await page.goto('https://leaftaps.com/crmsfa/control/main?externalLoginKey=EL29477304338');
  await page.waitForTimeout(2000);
  
});