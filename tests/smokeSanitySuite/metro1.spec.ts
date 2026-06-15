import { test, expect } from '@playwright/test';

test('Navigate to URL', async ({ page }) => {
  await page.goto('https://metro.co.uk/');

  await page.getByRole('button', { name: 'Accept' }).click();
    // Expect a logo.
  await expect(page.getByRole('banner').getByRole('link', { name: 'Metro logo' })).toBeVisible();
});

test('Navigate to Footer URL and click on links', async ({ page }) => {
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('link', { name: '© 2026 Associated Newspapers' }).click();
  await page.getByRole('link', { name: 'Powered by WordPress.com VIP' }).click();
  await page.getByRole('link', { name: 'Your ad choices' }).click();
 
});

test('Navigate to Social Share URL and click on links', async ({ page }) => {
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('link', { name: 'Metro on Instagram' }).click();
  await page.getByRole('link', { name: 'Metro on Facebook' }).click();
  await page.getByRole('link', { name: 'Metro on X' }).click();
});


test('validate Associated Newspapers footer link', async ({ page }) => {
  await page.goto('https://metro.co.uk');
  await page.getByRole('button', { name: 'Accept' }).click();
  // Scroll to footer
  await page.locator('footer').scrollIntoViewIfNeeded();

  // Get the link locator
  const associatedLink = page.getByRole('link', {
    name: /Associated Newspapers/i,
  });

  await expect(associatedLink).toBeVisible();

  // Click and wait for new tab
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    associatedLink.click(),
  ]);

  await newPage.waitForLoadState();

  // Verify destination
  await expect(newPage).toHaveURL('https://www.dmgmedia.co.uk/about/');
});



test('Validate the News Page',async({page})=>{
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.locator("//li[@class='accent--news']").click();
  await expect(page).toHaveURL('https://metro.co.uk/news/');
  await expect(page.locator("//div[@class='channel-header accent--news']//span[contains(text(),'News')]")).toBeVisible();
});

test('Verify the hamburger menu and its options',async({page})=>{
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('button', { name: 'Open Site Menu' }).click();
  await expect(page.getByRole('button', { name: 'Close Site Menu' })).toBeVisible();
});

test('Verify the search functionality',async({page})=>{
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('button', { name: 'Search Metro' }).click();
  await page.getByRole('textbox', { name: 'Search Metro' }).fill('Latest News');
  await page.getByRole('textbox', { name: 'Search Metro' }).press('Enter');
  await page.waitForLoadState();
});



test('Verifying the Home Page Menu', async ({ page }) => {
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('listitem').filter({ hasText: /^Trending$/ }).click();
  await page.getByRole('link', { name: 'Newsletters' }).click();
  await page.getByRole('link', { name: 'Video' }).click();
});

test('Verify the News Page Menu', async ({ page }) => {
  await page.goto('https://metro.co.uk/');
  await page.getByRole('button', { name: 'Accept' }).click();
 await page.getByRole('link', { name: 'News', exact: true }).click();
 await page.locator("//li[@class='current-menu-item accent--news']//li[3]").click();
});