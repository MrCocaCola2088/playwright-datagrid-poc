import { test, expect } from '@playwright/test';
import { DataGridPage } from '../pages/DataGridPage';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Customer Management
 * Entry:       /login
 * Happy path:  /login → /dashboard → /dashboard/customers (DataGrid)
 *
 * Key HTML elements & preferred selectors (data-testid preferred):
 *   - [data-testid="email-input"]              Login email
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - [data-testid="nav-customers"]            Sidebar link to customers
 *   - [data-testid="datagrid-search"]          Global search input
 *   - [data-testid="datagrid-header"]          Column header (sortable)
 *   - [data-testid="sort-name"]                Sort control for Name column
 *   - [data-testid="datagrid-row"]             Table row
 *   - [data-testid="row-checkbox"]             Row selection checkbox
 *   - [data-testid="select-all"]               Select-all checkbox
 *   - [data-testid="pagination-next"]          Next page button
 *   - [data-testid="bulk-action"]              Bulk actions dropdown/button
 *   - [data-testid="empty-state"]              Empty results message
 *
 * Known dynamic regions:
 *   - Loading skeletons while fetching page data
 *   - Toast notifications after bulk actions
 *   - Virtualized rows that appear on scroll
 *   - Filter chips that appear after applying filters
 *
 * Agent / MCP notes:
 *   Always prefer getByTestId over text or CSS.
 *   After navigation, wait for [data-testid="datagrid-row"] or empty state.
 *   Sorting and filtering trigger network requests – wait for network idle or specific marker.
 * -----------------------------------------------
 */

test.describe('DataGrid interactions', () => {
  test.beforeEach(async ({ page }) => {
    // Simulated login for the demo (in real suites use storageState)
    await page.goto('/login');
    await page.getByTestId('email-input').fill('demo@humanevolution.online');
    await page.getByTestId('password-input').fill('demo');
    await page.getByTestId('submit-login').click();
    await expect(page.getByTestId('nav-customers')).toBeVisible();
    await page.getByTestId('nav-customers').click();
  });

  test('search, sort, select rows and paginate', async ({ page }) => {
    const grid = new DataGridPage(page);

    // Search
    await grid.search('Acme');
    await grid.expectRowCount(1); // or adjust for demo data

    // Sort
    await grid.sortBy('name');
    await expect(page.getByTestId('sort-name')).toHaveAttribute('aria-sort', 'ascending');

    // Select and bulk action readiness
    await grid.selectRow(0);
    await expect(grid.bulkActionButton).toBeEnabled();

    // Pagination
    if (await grid.paginationNext.isEnabled()) {
      await grid.paginationNext.click();
      await expect(page.getByTestId('datagrid-row').first()).toBeVisible();
    }
  });
});
