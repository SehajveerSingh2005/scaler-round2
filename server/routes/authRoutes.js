import { Router } from 'express';
import { getDefaultUser, login, register } from '../controllers/authController.js';

const router = Router();

router.get('/default-user', getDefaultUser);
router.post('/login', login);
router.post('/register', register);

export default router;
