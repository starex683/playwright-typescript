import { Page } from '@playwright/test';
import { HomePage } from '../pages/components/HomePage';
import { NewsPage } from '../pages/components/NewsPage';
import { FooterPage } from '../pages/components/FooterPage';
export {};

export async function loadPages(page: Page): Promise<void> {
    globalThis.homePage = new HomePage(page);
    globalThis.newsPage = new NewsPage(page);
    globalThis.footerPage = new FooterPage(page);
}

declare global {
    var homePage: HomePage;
    var newsPage: NewsPage;
    var footerPage: FooterPage;
}

