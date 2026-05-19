import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/auth.controller';
import { protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { registerValidator, loginValidator } from '../validators/auth.validator';

const router = express.Router();

router.post('/register', validate(registerValidator), registerUser);
router.post('/login', validate(loginValidator), loginUser);
router.get('/me', protect, getMe);

export default router;
