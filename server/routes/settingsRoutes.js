import express from 'express';
import {
  getSettings,
  updateSettings,
  updateProfile,
  changePassword
} from '../controllers/settingsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.route('/')
  .get(getSettings)
  .put(updateSettings);

router.put('/profile', updateProfile);
router.put('/change-password', changePassword);

export default router;
