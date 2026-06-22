import {test}   from "@playwright/test";

test("Launch Browser", async ({ page }) => {
    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.setViewportSize({width: 1920, height: 1080});
    await page.locator("//input[@id='username']").fill("demoCSR2");
    await page.locator("//label[text()='Password']").fill("crmsfa");
    await page.locator("//input[@class='decorativeSubmit']").click();
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();
    await page.locator("//a[contains(text(),'Leads')]").click();
    await page.locator("//a[contains(text(),'Create Lead')]").click();  
    await page.locator("(//input[@name='companyName'])[2]").fill("TestLeaf");
    await page.locator("(//input[@name='firstName'])[3]").fill("saran");
    await page.locator("(//input[@name='lastName'])[3]").fill("kannan");
    await page.locator("(//input[@name='personalTitle'])").fill("Mr.");
    await page.locator("//input[@name='generalProfTitle']").fill("Software Tester");
    await page.locator("//input[@name='annualRevenue']").fill("1000000");
    await page.locator("//input[@name='departmentName']").fill("Testing");
    await page.locator("//input[@name='primaryPhoneNumber']").first().fill("9876543210");
    await page.locator("//input[@name='submitButton']").click();
});

