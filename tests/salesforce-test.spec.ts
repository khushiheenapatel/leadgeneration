import { test, expect } from '@playwright/test';

// TEST CASE 1
test('Test case 1 - Creation of leads and convert using convert button', async ({ page }) => {
  test.setTimeout(120000); 

  await page.goto('https://login.salesforce.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('khushiheenapatel@brave-koala-cbt4vp.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Annabeth@123');
  await page.getByRole('button', { name: 'Log In' }).click();
  
  if (await page.getByRole('textbox', { name: 'Verification Code' }).isVisible({ timeout: 5000 })) {
    await page.getByRole('textbox', { name: 'Verification Code' }).fill('QGN98RR3OM');
    await page.getByRole('button', { name: 'Verify' }).click();
  }

  await page.goto('https://brave-koala-cbt4vp-dev-ed.trailblaze.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
  await page.getByRole('button', { name: 'Setup' }).click();
  
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('menuitem', { name: 'Setup Opens in a new tab' }).click();
  const page1 = await page1Promise;
  
  await page1.goto('https://brave-koala-cbt4vp-dev-ed.trailblaze.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
  await page1.getByRole('button', { name: 'App Launcher' }).click();
  await page1.getByRole('combobox', { name: 'Search apps and items...' }).fill('leads');
  await page1.getByRole('option', { name: 'Leads' }).click();

  await page1.waitForURL(/\/Lead\/home/, { timeout: 30000 });

  await page1.getByRole('button', { name: 'New' }).click({ timeout: 15000 });

  await page1.getByRole('combobox', { name: 'Salutation' }).click();
  await page1.getByRole('option', { name: 'Mr.' }).click();
  await page1.locator('lightning-input').filter({ hasText: '*Last Name' }).click();
  await page1.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page1.getByRole('textbox', { name: 'Last Name' }).fill('P');
  await page1.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page1.getByRole('textbox', { name: 'Last Name' }).fill('Patel');
  await page1.getByRole('textbox', { name: 'Company' }).click();
  await page1.getByRole('textbox', { name: 'Company' }).fill('test');
  await page1.getByRole('button', { name: 'Save', exact: true }).click();
  

  await page1.waitForTimeout(2000);
  
  await page1.locator('button[name="Convert"]').first().dispatchEvent('click');
  
  await page1.waitForTimeout(2000);
  

  if (await page1.getByRole('textbox', { name: 'Account Name *' }).isVisible({ timeout: 5000 })) {
    await page1.getByRole('textbox', { name: 'Account Name *' }).click();
  }

  await page1.getByLabel('Convert Lead').getByRole('button', { name: 'Convert' }).dispatchEvent('click');
  
  await page1.waitForTimeout(2000);
  
  await page1.getByRole('button', { name: 'Go to Leads' }).click();

  await page1.close();
});

// TEST CASE 2
test('Test Case 2: Lead conversion and creation using manual stage completion', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://login.salesforce.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('khushiheenapatel@brave-koala-cbt4vp.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Annabeth@123');
  await page.getByRole('button', { name: 'Log In' }).click();
  
 
  if (await page.getByRole('textbox', { name: 'Verification Code' }).isVisible({ timeout: 5000 })) {
    await page.getByRole('textbox', { name: 'Verification Code' }).fill('QGN98RR3OM');
    await page.getByRole('button', { name: 'Verify' }).click();
  }

  await page.goto('https://brave-koala-cbt4vp-dev-ed.trailblaze.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
  await page.getByRole('button', { name: 'Setup' }).click();
  
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('menuitem', { name: 'Setup Opens in a new tab' }).click();
  const page1 = await page1Promise;
  
  await page1.getByRole('button', { name: 'App Launcher' }).click();
  await page1.getByRole('combobox', { name: 'Search apps and items...' }).fill('leads');
  await page1.getByRole('option', { name: 'Leads' }).click();
  
  
  await page1.waitForURL(/\/Lead/, { timeout: 30000 });
  
  await page1.getByRole('button', { name: 'New' }).click();
  await page1.getByRole('combobox', { name: 'Salutation' }).click();
  await page1.getByRole('option', { name: 'Ms.' }).click();
  await page1.getByRole('textbox', { name: 'Last Name' }).click();
  await page1.getByRole('textbox', { name: 'Last Name' }).fill('smith');
  await page1.getByRole('textbox', { name: 'Company' }).click();
  await page1.getByRole('textbox', { name: 'Company' }).fill('microsoft');
  await page1.getByRole('button', { name: 'Save', exact: true }).click();
  
 
  await page1.waitForTimeout(3000);
  
  
  for (let i = 0; i < 3; i++) {
    
    await page1.locator('button').filter({ hasText: 'Mark Status as Complete' }).dispatchEvent('click');
  
    await page1.waitForTimeout(2000);
  }

  await page1.waitForTimeout(3000);
  

  await page1.locator('button[name="Convert"]').first().dispatchEvent('click');
  
  await page1.waitForTimeout(3000);
  

  await page1.getByLabel('Convert Lead').getByRole('button', { name: 'Convert' }).dispatchEvent('click');
  

  await page1.waitForTimeout(3000);
  
  await page1.getByRole('button', { name: 'Go to Leads' }).click();


  await page1.close();
});

// API, DB - SOQL, UI, Fields dependency, Custom button - assign page (save changes)(picklists, radio buttons)
// Web page changes to backend - additional level ui changes
// Dynamic visibility of an element

// Create sheet - poc scenarios, open source apis for testing (postman), reports, screenshots, db soql leads, env handling 