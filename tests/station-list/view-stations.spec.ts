import { test, expect } from '../../fixtures';

test.describe('Station List', () => {
  const user = process.env.TEST_USER;
  const pass = process.env.TEST_PASS;
  if (!user || !pass) throw new Error('TEST_USER and TEST_PASS must be set in .env');

  test('Search for station id', async ({ loginPage, stationListPage }) => {
    await loginPage.login(user, pass);
    await stationListPage.navigate();
    await stationListPage.search('nev1158619');
    await expect(stationListPage.stationRow('1158619')).toBeVisible();
  });
});
