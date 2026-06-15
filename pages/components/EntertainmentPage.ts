import {expect, Page} from '@playwright/test';

export class EntertainmentPage {
    constructor(private page: Page) {}

    async navigateToEntertainmentPage() {
        await this.page.locator("//li[@class='accent--entertainment']").click();
    }


}