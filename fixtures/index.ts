import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { StationListPage } from '../pages/StationListPage';

type Fixtures = {
  loginPage: LoginPage;
  stationListPage: StationListPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  stationListPage: async ({ page }, use) => {
    await use(new StationListPage(page));
  },
});

export { expect } from '@playwright/test';
