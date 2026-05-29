import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class StationListPage extends BasePage {
  private readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('input[name="keyword"][placeholder="Search Station ID, SN"]');
  }

  async navigate() {
    await this.goto('/assets/stations');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
  }

  stationRow(stationId: string): Locator {
    return this.page.getByRole('row').filter({ hasText: stationId });
  }
}
