import { Page, expect } from '@playwright/test';

export class NewsPage {
    constructor(private page: Page) {
        // use the locator inside the constructor to initialize the page object
        this.page = page;
        
    }

    async navigateToNewsPage() {
        await this.page.locator("//li[@class='accent--news']").click();
    }

    async verifyNewsPage() {
        await expect(this.page).toHaveURL('https://metro.co.uk/news/');
        await expect(this.page.locator("//div[@class='channel-header accent--news']//span[contains(text(),'News')]")).toBeVisible();
    }

    async clickNewsMenu() {
        await this.page.getByRole('link', {name: 'News',exact: true,}).click();
    }

    async clickNewsSubMenu() {
        await this.page.locator("//li[@class='current-menu-item accent--news']//li[3]").click();
    }
}