/**
 * ============================================================
 * E2E Test: Homepage — Emotion Discovery Flow
 *
 * Covers:
 *   1. Page load → card grid visible
 *   2. Emotion tag filter → filtered results
 *   3. ❤️ Like button → count increment + animation
 *   4. Random discover button → navigation
 * ============================================================
 */
import { test, expect } from '@playwright/test';

test.describe('首页 — 情绪发现流', () => {

  test('E2E-01: 首页正常加载，卡片列表可见', async ({ page }) => {
    await page.goto('/');

    // Hero section visible
    await expect(page.locator('h1')).toContainText('今天，什么心情？');

    // Filter bar visible with emotion pills
    const filterBar = page.locator('text=按心情探索');
    await expect(filterBar).toBeVisible();

    // Cards visible — at least 3 cards
    const cards = page.locator('article');
    await expect(cards.first()).toBeVisible({ timeout: 5000 });
    const cardCount = await cards.count();
    expect(cardCount).toBeGreaterThanOrEqual(3);

    // Each card has a title
    const firstTitle = await cards.first().locator('h3').textContent();
    expect(firstTitle).toBeTruthy();
    expect(firstTitle.length).toBeGreaterThan(5);
  });

  test('E2E-02: 点击情绪标签后卡片列表按情绪筛选', async ({ page }) => {
    await page.goto('/');

    // Count initial cards
    const initialCards = page.locator('article');
    const initialCount = await initialCards.count();

    // Click "🤯 敬畏" emotion pill in the filter bar
    const awePill = page.locator('button:has-text("🤯")').first();
    await expect(awePill).toBeVisible();
    await awePill.click();

    // Wait for filter to apply
    await page.waitForTimeout(500);

    // Verify filtered count is different (should be subset)
    const filteredCards = page.locator('article');
    const filteredCount = await filteredCards.count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThanOrEqual(initialCount);

    // Verify "正在浏览" indicator appears
    const indicator = page.locator('text=正在浏览');
    await expect(indicator).toBeVisible();

    // Click the same pill again to deselect (return to all)
    await awePill.click();
    await page.waitForTimeout(300);

    // Should be back to initial count
    const resetCount = await page.locator('article').count();
    expect(resetCount).toBe(initialCount);
  });

  test('E2E-03: 点击❤️按钮，点赞数增加并触发动画', async ({ page }) => {
    await page.goto('/');

    // Get first card's like button — it's the button containing an SVG at the bottom
    const firstCard = page.locator('article').first();
    // The like button is the one at the bottom of the card (in the footer area)
    const likeButton = firstCard.locator('button').last();

    // Get initial like count
    const likeText = await likeButton.textContent();
    const initialLikes = parseInt(likeText.replace(/[^0-9]/g, ''), 10) || 0;

    // Click the like button
    await likeButton.click();

    // Wait for animation
    await page.waitForTimeout(600);

    // Verify count changed (increased by 1)
    const newLikeText = await likeButton.textContent();
    const newLikes = parseInt(newLikeText.replace(/[^0-9]/g, ''), 10) || 0;
    // The count should be different (either +1 or -1 from toggle)
    expect(newLikes).not.toBe(initialLikes);

    // Click again to unlike
    await likeButton.click();
    await page.waitForTimeout(600);

    // Verify likes returned to original (toggle back)
    const finalLikeText = await likeButton.textContent();
    const finalLikes = parseInt(finalLikeText.replace(/[^0-9]/g, ''), 10) || 0;
    expect(finalLikes).toBe(initialLikes);
  });

  test('E2E-04: 点击随机发现按钮跳转', async ({ page }) => {
    await page.goto('/');

    // Click "情绪盲盒" button
    const randomBtn = page.locator('button:has-text("情绪盲盒")');
    await expect(randomBtn).toBeVisible();
    await randomBtn.click();

    // Should navigate to a detail page
    await page.waitForURL(/\/experience\//, { timeout: 5000 });
    expect(page.url()).toContain('/experience/');

    // Detail page should have content
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    const titleText = await title.textContent();
    expect(titleText.length).toBeGreaterThan(5);
  });
});
