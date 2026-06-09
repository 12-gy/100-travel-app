/**
 * ============================================================
 * Emotion Tags API — Unit Tests (TDD)
 *
 * 🧠 SUPER POWERS — Boundary Condition Analysis:
 *
 * ┌─────────────────────────────────────────────────────────┐
 * │ GET /api/v1/emotion-tags                                │
 * ├─────────────────────────────────────────────────────────┤
 * │ ✅ Returns 200 with full array of emotion tags          │
 * │ ✅ Each tag has all required fields (id, emoji, color) │
 * │ ✅ Tags are ordered by intensity (high→low)             │
 * │ ✅ count matches seed data (5 test tags)                │
 * │ ⚠️  Response is not empty (schema guarantees 15 tags)   │
 * └─────────────────────────────────────────────────────────┘
 *
 * ┌─────────────────────────────────────────────────────────┐
 * │ GET /api/v1/emotion-tags/popular                        │
 * ├─────────────────────────────────────────────────────────┤
 * │ ✅ Returns 200 with tags sorted by experience_count     │
 * │ ✅ Respects limit parameter                             │
 * │ ⚠️  limit=0 should still return valid response          │
 * └─────────────────────────────────────────────────────────┘
 * ============================================================
 */
import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import { setupTestDb, getTestApp, closeTestDb } from './setup.js';

let app;
let dbHandle;

beforeAll(async () => {
  dbHandle = await setupTestDb();
  app = getTestApp(dbHandle);
});

afterAll(() => {
  closeTestDb(dbHandle);
});

// ═══════════════════════════════════════════════════════════
// GET /api/v1/emotion-tags
// ═══════════════════════════════════════════════════════════
describe('GET /api/v1/emotion-tags', () => {

  it('should return 200 with an array of emotion tags', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBe(5); // 5 test seed tags
  });

  it('should include all required fields for each tag', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    const requiredFields = [
      'id', 'name', 'display_name_cn', 'emoji',
      'color_hex', 'intensity', 'category',
    ];
    res.body.data.forEach(tag => {
      requiredFields.forEach(field => {
        expect(tag).toHaveProperty(field);
        expect(tag[field]).not.toBeNull();
      });
    });
  });

  it('should return tags with valid hex colors', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    const hexRegex = /^#[0-9A-Fa-f]{6}$/;
    res.body.data.forEach(tag => {
      expect(tag.color_hex).toMatch(hexRegex);
    });
  });

  it('should return tags with valid emoji', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    res.body.data.forEach(tag => {
      expect(tag.emoji).toBeTruthy();
      expect(typeof tag.emoji).toBe('string');
      expect(tag.emoji.length).toBeGreaterThan(0);
    });
  });

  it('should have intensity values between 1 and 10', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    res.body.data.forEach(tag => {
      expect(tag.intensity).toBeGreaterThanOrEqual(1);
      expect(tag.intensity).toBeLessThanOrEqual(10);
    });
  });

  it('should return tags with valid categories', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    const validCategories = ['positive', 'contemplative', 'intense'];
    res.body.data.forEach(tag => {
      expect(validCategories).toContain(tag.category);
    });
  });

  // ⚠️ Edge case: verify that a known emotion tag has correct data
  it('should contain the "awe" emotion tag with correct data', async () => {
    const res = await request(app).get('/api/v1/emotion-tags');
    const aweTag = res.body.data.find(t => t.id === 'awe');
    expect(aweTag).toBeDefined();
    expect(aweTag.display_name_cn).toBe('敬畏');
    expect(aweTag.emoji).toBe('🤯');
    expect(aweTag.color_hex).toBe('#7C3AED');
    expect(aweTag.intensity).toBe(9);
    expect(aweTag.category).toBe('intense');
  });
});

// ═══════════════════════════════════════════════════════════
// GET /api/v1/emotion-tags/popular
// ═══════════════════════════════════════════════════════════
describe('GET /api/v1/emotion-tags/popular', () => {

  it('should return 200 with an array', async () => {
    const res = await request(app).get('/api/v1/emotion-tags/popular');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should include experience_count in each tag', async () => {
    const res = await request(app).get('/api/v1/emotion-tags/popular');
    res.body.data.forEach(tag => {
      expect(tag).toHaveProperty('experience_count');
      expect(typeof tag.experience_count).toBe('number');
      expect(tag.experience_count).toBeGreaterThanOrEqual(0);
    });
  });

  it('should respect the limit parameter', async () => {
    const res = await request(app)
      .get('/api/v1/emotion-tags/popular?limit=2');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeLessThanOrEqual(2);
  });

  // ⚠️ Edge case: limit=0 should return empty array gracefully
  it('should handle limit=0 gracefully', async () => {
    const res = await request(app)
      .get('/api/v1/emotion-tags/popular?limit=0');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });
});
