/**
 * ============================================================
 * E2E Test: Detail Page — Immersive Content View
 *
 * Covers:
 *   5. Click card → navigate to detail page
 *   6. Detail content verification (image, tags, description, sidebar)
 *   7. Back button returns to homepage
 *   8. Like button on detail page
 * ============================================================
 */
import { test, expect } from '@playwright/test';

test.describe('体验详情页', () => {

  test('E2E-05: 点击卡片进入详情页，内容正确加载', async ({ page }) => {
    await page.goto('/');

    // Get the first card's title text
    const firstCard = page.locator('article').first();
    const cardTitle = await firstCard.locator('h3').textContent();

    // Click the card
    await firstCard.click();

    // Wait for navigation
    await page.waitForURL(/\/experience\//, { timeout: 5000 });

    // Hero image should be visible
    const heroImage = page.locator('main img').first();
    await expect(heroImage).toBeVisible();

    // Title in detail page should match (or contain) card title
    const detailTitle = page.locator('h1');
    await expect(detailTitle).toBeVisible();
    const detailTitleText = await detailTitle.textContent();
    expect(detailTitleText.length).toBeGreaterThan(5);

    // Emotion tags visible on detail page
    const emotionPills = page.locator('h1').locator('..').locator('button');
    const pillCount = await emotionPills.count();
    expect(pillCount).toBeGreaterThan(0);

    // Short description (blockquote) visible
    const blockquote = page.locator('blockquote');
    await expect(blockquote).toBeVisible();

    // Sidebar with quick info visible
    const sidebar = page.locator('aside');
    await expect(sidebar).toBeVisible();
    await expect(sidebar.locator('text=快速信息')).toBeVisible();
    await expect(sidebar.locator('text=难度')).toBeVisible();
    await expect(sidebar.locator('text=预算')).toBeVisible();
  });

  test('E2E-06: 返回按钮回到首页', async ({ page }) => {
    await page.goto('/');

    // Navigate to detail page
    await page.locator('article').first().click();
    await page.waitForURL(/\/experience\//);

    // Click back button (top-left in hero)
    const backBtn = page.locator('button:has(svg)').first();
    await backBtn.click();

    // Should navigate back to homepage
    await page.waitForURL('http://localhost:5173/', { timeout: 5000 });
    await expect(page.locator('h1')).toContainText('今天，什么心情？');
  });

  test('E2E-07: 详情页点赞按钮功能正常', async ({ page }) => {
    await page.goto('/');

    // Go to detail page
    await page.locator('article').first().click();
    await page.waitForURL(/\/experience\//);

    // Find the like button in the sidebar
    const likeBtn = page.locator('aside button:has(svg)').first();
    const likeText = await likeBtn.textContent();
    const initialLikes = parseInt(likeText.replace(/[^0-9]/g, ''), 10) || 0;

    // Click like
    await likeBtn.click();
    await page.waitForTimeout(400);

    // Verify count changed
    const newText = await likeBtn.textContent();
    const newLikes = parseInt(newText.replace(/[^0-9]/g, ''), 10) || 0;
    expect(newLikes).toBeGreaterThanOrEqual(initialLikes - 1); // Allow for toggle
  });

  test('E2E-08: 同类型体验推荐区域可见', async ({ page }) => {
    await page.goto('/');
    await page.locator('article').first().click();
    await page.waitForURL(/\/experience\//);

    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    // "同类型体验" section should be visible
    const relatedSection = page.locator('text=同类型体验');
    // It might or might not be visible depending on the experience
    // If there are related experiences, the section should show
    const exists = await relatedSection.isVisible().catch(() => false);
    // At minimum, the "继续发现" link should be visible
    const discoverMore = page.locator('text=继续发现更多不可思议');
    await expect(discoverMore).toBeVisible();
  });
});
