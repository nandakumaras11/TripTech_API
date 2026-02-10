import { Router } from 'express';
import { searchLocations, getRecentSearches } from '../controllers/locationController.js';
import auth from '../middleware/authMiddleware.js';

const router = Router();

router.get('/search', auth, searchLocations);
router.get('/recent', auth, getRecentSearches);

export default router;
