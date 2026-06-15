import { Page, expect } from '@playwright/test';

export class FooterPage {
    constructor(private page: Page) {}

    async scrollToFooter() {
        await this.page.locator('footer').scrollIntoViewIfNeeded();
    }

    async clickAssociatedNewspapers() {
        await this.page
            .getByRole('link', {
                name: /Associated Newspapers/i,
            })
            .click();
    }

    async clickWordPressVIP() {
        await this.page
            .getByRole('link', {
                name: 'Powered by WordPress.com VIP',
            })
            .click();
    }

    async clickAdChoices() {
        await this.page
            .getByRole('link', {
                name: 'Your ad choices',
            })
            .click();
    }

    async validateAssociatedNewspapersLink() {
        const link = this.page.getByRole('link', {
            name: /Associated Newspapers/i,
        });

        await expect(link).toBeVisible();

        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            link.click(),
        ]);

        await newPage.waitForLoadState();

        await expect(newPage).toHaveURL(
            'https://www.dmgmedia.co.uk/about/'
        );
    }
}