import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';


test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_KEY!);
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

}
)