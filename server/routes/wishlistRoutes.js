import { Router } from 'express';
import { getWishlistByUser, removeWishlistItem, toggleWishlistItem } from '../controllers/wishlistController.js';

const router = Router();

router.get('/:userId', getWishlistByUser);
router.post('/toggle', toggleWishlistItem);
router.delete('/:userId/:productId', removeWishlistItem);

export default router;
