import { test, expect } from "@playwright/test";

test("toolsqa", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");

  await page.locator('//input[@id="firstName"]').fill("Abhishek");
  await page.locator('//input[@id="lastName"]').fill("Gargya");

  await expect(page.locator('//input[@id="firstName"]')).toHaveValue("Abhishek");

  await page.locator('//input[@placeholder="name@example.com"]').fill("demo12345@gmail.com");

  await page.locator('//label[@for="gender-radio-1"]').click();
  await expect(page.locator('//input[@id="gender-radio-1"]')).toBeChecked();

  await page
    .locator('//input[@placeholder="Mobile Number"]')
    .fill("8998092312");
  await expect(
    page.locator('//input[@placeholder="Mobile Number"]'),
  ).toHaveAttribute("maxlength", "10");

  await page.locator('//input[@class="subjects-auto-complete__input"]').fill("Maths");
  await page.keyboard.press("Enter");


  await page.locator('//label[@for="hobbies-checkbox-1"]').click();
  await expect(page.locator('//input[@id="hobbies-checkbox-1"]')).toBeChecked();

  await page.locator('//textarea[@placeholder="Current Address"]').fill("Chandigarh University, Gharuan");

  await expect(
    page.locator('//textarea[@placeholder="Current Address"]'),
  ).toBeEditable();

  await page.locator('//div[@class="css-19bb58m"]').click();
  await page.locator('//div[text()="Rajasthan"]').click();
  await expect(page.locator('//div[text()="Rajasthan"]')).toBeVisible();

  await page.locator('//input[@id="react-select-4-input"]').click();
  await page.locator('//div[text()="Jaipur"]').click();
  await expect(page.locator('//div[text()="Jaipur"]')).toBeVisible();

  await expect(page.locator('//button[text()="Submit"]')).toBeEnabled();
  await page.locator('//button[text()="Submit"]').click();

  await expect(
    page.locator('//div[@id="example-modal-sizes-title-lg"]'),
  ).toBeVisible();

  await page.waitForTimeout(3000);
  await page.screenshot({ path: "screenshots/toolsqa.png" });

//   await expect(page).toHaveScreenshot('toolqashot.png');

});