import express from 'express';
import authRoutes from './auth.routes';
import leadRoutes from './lead.routes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/leads', leadRoutes);

export default router;
