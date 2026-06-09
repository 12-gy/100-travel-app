/**
 * ============================================================
 * E2E Test: Backend API — Direct HTTP Verification
 *
 * Covers:
 *   9.  GET /api/v1/experiences → list + pagination
 *   10. GET /api/v1/experiences/:id → detail + 404
 *   11. POST /api/v1/experiences/like/:id → increment
 *   12. GET /api/v1/emotion-tags → full catalog
 *
 * These tests verify the real backend is running and serving data.
 * ============================================================
 */
import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:3001/api/v1';

test.describe('后端 API — 直连验证', () => {

  test('E2E-09: GET /experiences 返回体验列表 + 分页元数据', async ({ request }) => {
    const response = await request.get(`${API_BASE}/experiences`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThanOrEqual(1);
    expect(body.meta).toBeDefined();
    expect(body.meta.page).toBe(1);
    expect(body.meta.total).toBeGreaterThanOrEqual(1);
    expect(body.error).toBeNull();
  });

  test('E2E-09b: GET /experiences?emotion=awe 按情绪筛选', async ({ request }) => {
    const response = await request.get(`${API_BASE}/experiences?emotion=awe`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);

    // Every returned experience should have 'awe' in its emotion_tags
    body.data.forEach(exp => {
      const tags = Array.isArray(exp.emotion_tags)
        ? exp.emotion_tags
        : JSON.parse(exp.emotion_tags);
      expect(tags).toContain('awe');
    });
  });

  test('E2E-10a: GET /experiences/:id 返回体验详情', async ({ request }) => {
    // First get a valid ID from the list
    const listRes = await request.get(`${API_BASE}/experiences`);
    const list = await listRes.json();
    const firstId = list.data[0].id;

    // Fetch detail
    const response = await request.get(`${API_BASE}/experiences/${firstId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.id).toBe(firstId);
    expect(body.data.title).toBeTruthy();
    expect(body.data.location).toBeTruthy();
    expect(body.data.short_description).toBeTruthy();
    expect(body.data.emotion_tags).toBeDefined();
  });

  test('E2E-10b: GET /experiences/:id 不存在返回404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/experiences/this_does_not_exist_999`);
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.error.code).toBe('EXPERIENCE_NOT_FOUND');
  });

  test('E2E-11: POST /experiences/like/:id 点赞递增', async ({ request }) => {
    // Get a valid experience
    const listRes = await request.get(`${API_BASE}/experiences`);
    const list = await listRes.json();
    const targetId = list.data[0].id;
    const beforeLikes = list.data[0].likes;

    // Like it
    const response = await request.post(`${API_BASE}/experiences/like/${targetId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.likes).toBe(beforeLikes + 1);

    // Verify persistence
    const verifyRes = await request.get(`${API_BASE}/experiences/${targetId}`);
    const verify = await verifyRes.json();
    expect(verify.data.likes).toBe(beforeLikes + 1);
  });

  test('E2E-12: GET /emotion-tags 返回完整情绪标签列表', async ({ request }) => {
    const response = await request.get(`${API_BASE}/emotion-tags`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThanOrEqual(15);

    // Each tag must have core fields
    body.data.forEach(tag => {
      expect(tag.id).toBeTruthy();
      expect(tag.display_name_cn).toBeTruthy();
      expect(tag.emoji).toBeTruthy();
      expect(tag.color_hex).toMatch(/^#[\dA-Fa-f]{6}$/);
      expect(tag.intensity).toBeGreaterThanOrEqual(1);
      expect(tag.intensity).toBeLessThanOrEqual(10);
    });

    // Check a known tag
    const aweTag = body.data.find(t => t.id === 'awe');
    expect(aweTag).toBeDefined();
    expect(aweTag.display_name_cn).toBe('敬畏');
    expect(aweTag.emoji).toBe('🤯');
  });
});
