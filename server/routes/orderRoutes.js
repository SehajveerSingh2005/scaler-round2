import { Router } from 'express';
import { checkoutOrder, getOrderByCode, getOrdersByUser } from '../controllers/orderController.js';

const router = Router();

router.get('/', getOrdersByUser);
router.get('/code/:code', getOrderByCode);
router.post('/checkout', checkoutOrder);

export default router;
