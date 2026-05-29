import { test, expect } from '../../fixtures';

test.describe('Station List', () => {
  test('Search for station id', async ({ loginPage, stationListPage }) => {
    await loginPage.login(process.env.TEST_USER!, process.env.TEST_PASS!);
    await stationListPage.navigate();
    await stationListPage.search('nev1158619');
    await expect(stationListPage.stationRow('1158619')).toBeVisible();
  });
});
