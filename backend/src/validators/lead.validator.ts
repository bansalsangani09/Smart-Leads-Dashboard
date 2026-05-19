import Joi from 'joi';

export const leadValidator = Joi.object({
  name: Joi.string().required().min(2).max(50),
  email: Joi.string().email().required(),
  status: Joi.string().valid('New', 'Contacted', 'Qualified', 'Lost').optional(),
  source: Joi.string().valid('Website', 'Instagram', 'Referral').required(),
});

export const updateLeadValidator = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  email: Joi.string().email().optional(),
  status: Joi.string().valid('New', 'Contacted', 'Qualified', 'Lost').optional(),
  source: Joi.string().valid('Website', 'Instagram', 'Referral').optional(),
});
