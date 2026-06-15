import { Page, expect } from '@playwright/test';


export class HomePage {
    constructor(private page: Page) {

        this.page = page;
    }

    async navigate() {
        await this.page.goto('https://metro.co.uk/');
    }

    async acceptCookies() {
        await this.page.getByRole('button', { name: 'Accept' }).click();
    }

    async verifyLogo() {
        await expect(
            this.page.getByRole('banner')
                .getByRole('link', { name: 'Metro logo' })
        ).toBeVisible();
    }

    async openHamburgerMenu() {
        await this.page.getByRole('button', { name: 'Open Site Menu' }).click();
    }

    async verifyHamburgerMenuOpened() {
        await expect(
            this.page.getByRole('button', { name: 'Close Site Menu' })
        ).toBeVisible();
    }

    async search(searchText: string) {
        await this.page.getByRole('button', { name: 'Search Metro' }).click();
        await this.page.getByRole('textbox', { name: 'Search Metro' }).fill(searchText);

        await this.page
            .getByRole('textbox', { name: 'search metro' })
            .press('Enter');
    }

    async clickTrending() {
        await this.page
            .getByRole('listitem')
            .filter({ hasText: /^Trending$/ })
            .click();
    }

    async clickNewsletters() {
        await this.page.getByRole('link', { name: 'Newsletters' }).click();
    }

    async clickVideo() {
        await this.page.getByRole('link', { name: 'Video' }).click();
    }

    async clickInstagram() {
        await this.page.getByRole('link', { name: 'Metro on Instagram' }).click();
    }

    async clickFacebook() {
        await this.page.getByRole('link', { name: 'Metro on Facebook' }).click();
    }

    async clickTwitter() {
        await this.page.getByRole('link', { name: 'Metro on X' }).click();
    }
}