import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for a typical SaaS DataGrid / advanced table.
 * Prefer data-testid selectors for stability.
 */
export class DataGridPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly columnHeaders: Locator;
  readonly rows: Locator;
  readonly paginationNext: Locator;
  readonly selectAllCheckbox: Locator;
  readonly bulkActionButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('datagrid-search');
    this.columnHeaders = page.getByTestId('datagrid-header');
    this.rows = page.getByTestId('datagrid-row');
    this.paginationNext = page.getByTestId('pagination-next');
    this.selectAllCheckbox = page.getByTestId('select-all');
    this.bulkActionButton = page.getByTestId('bulk-action');
  }

  async goto() {
    await this.page.goto('/dashboard/customers');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.page.keyboard.press('Enter');
  }

  async sortBy(column: string) {
    await this.page.getByTestId(`sort-${column}`).click();
  }

  async selectRow(index: number) {
    await this.rows.nth(index).getByTestId('row-checkbox').check();
  }

  async expectRowCount(count: number) {
    await expect(this.rows).toHaveCount(count);
  }
}
