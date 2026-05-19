import express from 'express';
import { getLeads, getLeadById, createLead, updateLead, deleteLead, exportLeads } from '../controllers/lead.controller';
import { protect } from '../middleware/auth.middleware';
import { restrictTo } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { leadValidator, updateLeadValidator } from '../validators/lead.validator';

const router = express.Router();

router.route('/')
  .get(protect, getLeads)
  .post(protect, restrictTo('Admin'), validate(leadValidator), createLead);

router.route('/export')
  .get(protect, restrictTo('Admin'), exportLeads);

router.route('/:id')
  .get(protect, getLeadById)
  .put(protect, validate(updateLeadValidator), updateLead)
  .delete(protect, restrictTo('Admin'), deleteLead);

export default router;
