/**
 * Emotion Tags Routes
 *
 * Mounted at /api/v1/emotion-tags
 */
import { Router } from 'express';
import {
  listEmotionTags,
  popularEmotionTags,
} from '../controllers/emotionTagsController.js';

export const emotionTagsRouter = Router();

// GET /api/v1/emotion-tags
emotionTagsRouter.get('/', listEmotionTags);

// GET /api/v1/emotion-tags/popular
emotionTagsRouter.get('/popular', popularEmotionTags);
