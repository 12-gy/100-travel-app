/**
 * Experiences Routes
 *
 * Mounted at /api/v1/experiences
 */
import { Router } from 'express';
import {
  listExperiences,
  getExperience,
  likeExperience,
} from '../controllers/experiencesController.js';

export const experiencesRouter = Router();

// GET  /api/v1/experiences
// GET  /api/v1/experiences?emotion=awe&category=natural_wonder&sort=likes
experiencesRouter.get('/', listExperiences);

// POST /api/v1/experiences/like/:id  (must be before /:id to avoid route conflict)
experiencesRouter.post('/like/:id', likeExperience);

// GET  /api/v1/experiences/:id
experiencesRouter.get('/:id', getExperience);
