import { test } from '@playwright/test';
import { HomePage } from '../../pages/components/HomePage';
import { FooterPage } from '../../pages/components/FooterPage';
import { NewsPage } from '../../pages/components/NewsPage';

test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.acceptCookies();
});

test('Navigate to URL', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.verifyLogo();
});

test('Verifying the Home Page Menu', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickTrending();
    await homePage.clickNewsletters();
    await homePage.clickVideo();
});

test('Verify the News Page Menu', async ({ page }) => {
    const newsPage = new NewsPage(page);
    await newsPage.clickNewsMenu();
    await newsPage.clickNewsSubMenu();
});


test('Verify the search functionality', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.search('Latest News');
});

test('Verify the hamburger menu and its options', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openHamburgerMenu();
    await homePage.verifyHamburgerMenuOpened();
});

test('Validate the News Page', async ({ page }) => {
    const newsPage = new NewsPage(page);
    await newsPage.navigateToNewsPage();
    await newsPage.verifyNewsPage();
});

test('Navigate to Footer URL and click on links', async ({ page }) => {
    const footerPage = new FooterPage(page);
    await footerPage.scrollToFooter();
    await footerPage.clickAssociatedNewspapers();
    await footerPage.clickWordPressVIP();
    await footerPage.clickAdChoices();
});

test('Navigate to Social Share URL and click on links', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickFacebook();
    await homePage.clickTwitter();
});

test('Validate Associated Newspapers footer link', async ({ page }) => {
    const footerPage = new FooterPage(page);
    await footerPage.scrollToFooter();
    await footerPage.validateAssociatedNewspapersLink();
});







