import express from 'express';
import { createResume, getResume, updateResume } from '../controllers/ResumeController.js';
import authMiddleware from '../middleware/AuthMiddleware.js';

const router = express.Router();

router.post('/resume/reg',authMiddleware, createResume),
router.get('/resume/data', authMiddleware, getResume),
router.patch('/resume/:id', authMiddleware, updateResume)

export default router
