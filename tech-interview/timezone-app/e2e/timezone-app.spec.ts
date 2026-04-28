import { test, expect, type Page } from '@playwright/test';

type TimezoneData = {
  label: string;
  timezone: string;
};

const createTimezoneData = (label: string, timezone: string): TimezoneData => ({
  label,
  timezone,
});

const timezoneRows = (page: Page) => page.locator('table tbody tr');

const openAddTimezoneForm = async (page: Page) => {
  await page.getByRole('button', { name: 'Add timezone' }).click();
  await expect(page.locator('form')).toBeVisible();
};

const addTimezone = async (page: Page, data: TimezoneData) => {
  await openAddTimezoneForm(page);
  await page.getByLabel('Label').fill(data.label);
  await page.getByLabel('Location').selectOption(data.timezone);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('form')).not.toBeVisible();
};

test.describe('Timezone App', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.clear();
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Time Keeper' })).toBeVisible();
    await expect(timezoneRows(page)).toHaveCount(1);
  });

  test('should have correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Time Keeper/);
  });

  test('should automatically create local timezone marked as "You"', async ({ page }) => {
    const localTimezoneRow = timezoneRows(page).first();

    await expect(localTimezoneRow.locator('td').first()).toContainText('(You)');

    const timezoneText = await localTimezoneRow.locator('td').nth(1).textContent();
    expect(timezoneText).toMatch(/^[A-Za-z_]+\/[A-Za-z_]+$/);

    const timeText = await localTimezoneRow.locator('td').nth(2).textContent();
    expect(timeText ?? '').toMatch(/^\d{1,2}:\d{2}\s*(AM|PM)$/);
  });

  test('should allow adding a new timezone with custom label', async ({ page }) => {
    const testData = createTimezoneData('Europe HQ', 'America/New_York');

    await addTimezone(page, testData);

    await expect(timezoneRows(page)).toHaveCount(2);

    const newTimezoneRow = page.locator('table tbody tr:has-text("Europe HQ")');
    await expect(newTimezoneRow).toBeVisible();
    await expect(newTimezoneRow.locator('td').first()).not.toContainText('(You)');
    await expect(newTimezoneRow.locator('td').nth(1)).toContainText(testData.timezone);

    const timeText = await newTimezoneRow.locator('td').nth(2).textContent();
    expect(timeText ?? '').toMatch(/^\d{1,2}:\d{2}\s*(AM|PM)$/);
  });

  test('should hide form after successful submission', async ({ page }) => {
    await addTimezone(page, createTimezoneData('Test Timezone', 'America/Chicago'));
    await expect(page.locator('form')).not.toBeVisible();
  });

  test('should allow deleting non-local timezones', async ({ page }) => {
    await addTimezone(page, createTimezoneData('Test Delete', 'America/Denver'));

    await expect(timezoneRows(page)).toHaveCount(2);

    const deleteButton = page
      .locator('table tbody tr:has-text("Test Delete")')
      .getByRole('button', { name: /Delete/ });

    await deleteButton.click();

    await expect(timezoneRows(page)).toHaveCount(1);
    await expect(page.locator('table tbody tr:has-text("Test Delete")')).toHaveCount(0);
  });

  test('should prevent form submission with empty timezone selection', async ({ page }) => {
    await openAddTimezoneForm(page);
    await page.getByLabel('Label').fill('Test Label');

    const initialRowCount = await timezoneRows(page).count();
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.locator('form')).toBeVisible();
    await expect(timezoneRows(page)).toHaveCount(initialRowCount);
  });

  test('should prevent form submission with empty label', async ({ page }) => {
    await openAddTimezoneForm(page);
    await page.getByLabel('Location').selectOption('America/Los_Angeles');
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.locator('form')).toBeVisible();
    await expect(timezoneRows(page)).toHaveCount(1);
  });

  test('should prevent duplicate timezones and update existing ones', async ({ page }) => {
    await addTimezone(page, createTimezoneData('Original Label', 'America/New_York'));
    await addTimezone(page, createTimezoneData('Updated Label', 'America/New_York'));

    await expect(timezoneRows(page)).toHaveCount(2);
    await expect(page.locator('table tbody tr:has-text("Updated Label")')).toBeVisible();
    await expect(page.locator('table tbody tr:has-text("Original Label")')).toHaveCount(0);
  });

  test('should display all required table headers', async ({ page }) => {
    for (const header of ['Label', 'Timezone', 'Local Time']) {
      await expect(page.getByRole('columnheader', { name: header })).toBeVisible();
    }
  });

  test('should show time in correct format', async ({ page }) => {
    const timeText = await timezoneRows(page).first().locator('td').nth(2).textContent();
    expect(timeText ?? '').toMatch(/^\d{1,2}:\d{2}\s*(AM|PM)$/);
  });

  test('form should reset after successful submission', async ({ page }) => {
    await addTimezone(page, createTimezoneData('Test Reset', 'America/Chicago'));

    await openAddTimezoneForm(page);
    await expect(page.getByLabel('Label')).toHaveValue('');
    await expect(page.getByLabel('Location')).toHaveValue('');
  });

  test('should toggle form visibility when clicking Add timezone button', async ({ page }) => {
    await expect(page.locator('form')).not.toBeVisible();

    await page.getByRole('button', { name: 'Add timezone' }).click();
    await expect(page.locator('form')).toBeVisible();

    await page.getByRole('button', { name: 'Add timezone' }).click();
    await expect(page.locator('form')).not.toBeVisible();
  });

  test('should sort timezones by current time', async ({ page }) => {
    test.fail(true, 'Known issue: the app currently sorts by label instead of by current time.');

    await addTimezone(page, createTimezoneData('Z New York', 'America/New_York'));
    await addTimezone(page, createTimezoneData('A Los Angeles', 'America/Los_Angeles'));
    await addTimezone(page, createTimezoneData('M Honolulu', 'Pacific/Honolulu'));

    const rowLabels = await page.locator('table tbody tr td:first-child').allTextContents();
    const nonLocalLabels = rowLabels
      .map((label) => label.replace('(You)', '').trim())
      .filter((label) => label !== 'Local');

    expect(nonLocalLabels).toEqual([
      'M Honolulu',
      'A Los Angeles',
      'Z New York',
    ]);
  });

  test('should NOT allow deleting the local "You" timezone', async ({ page }) => {
    test.fail(true, 'Known issue: the local timezone row is currently deletable.');

    const localRow = page.locator('table tbody tr:has-text("(You)")');
    const initialRowCount = await timezoneRows(page).count();

    await expect(localRow).toBeVisible();

    const localDeleteButton = localRow.getByRole('button', { name: /Delete/ });
    await localDeleteButton.click();

    await expect(timezoneRows(page)).toHaveCount(initialRowCount);
    await expect(page.locator('table tbody tr:has-text("(You)")')).toBeVisible();
  });

  test('should delete only the selected row when labels are duplicated', async ({ page }) => {
    test.fail(true, 'Known issue: deleting one row removes all rows that share the same label.');

    await addTimezone(page, createTimezoneData('Office', 'America/New_York'));
    await addTimezone(page, createTimezoneData('Office', 'America/Los_Angeles'));

    await expect(timezoneRows(page)).toHaveCount(3);

    const newYorkRow = page.getByRole('row', { name: /Office America\/New_York/ });
    await newYorkRow.getByRole('button', { name: /Delete/ }).click();

    await expect(page.getByRole('row', { name: /Office America\/New_York/ })).toHaveCount(0);
    await expect(page.getByRole('row', { name: /Office America\/Los_Angeles/ })).toBeVisible();
    await expect(timezoneRows(page)).toHaveCount(2);
  });
});
