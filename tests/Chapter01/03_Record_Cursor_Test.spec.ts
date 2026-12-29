//Import playwright module
import{test, expect} from "@playwright/test"

//Write a test 
test('My First Playwright TypeScript Test', async({page})=>{
    //Go to URL 
    await page.goto('https://github.com/SangameshPK-2003');

    //Validate page title
    await expect(page).toHaveTitle(/SangameshPK-2003/);
    await expect(page.getByRole('link', { name: 'Repositories' })).toBeVisible();

})