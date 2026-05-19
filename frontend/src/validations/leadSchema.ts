import Joi from 'joi';

export const leadSchema = Joi.object({
  name: Joi.string().min(2).required().messages({
    'string.min': 'Name must be at least 2 characters',
    'any.required': 'Name is required',
  }),
  email: Joi.string().email({ tlds: { allow: false } }).required().messages({
    'string.email': 'Invalid email address',
    'any.required': 'Email is required',
  }),
  status: Joi.string().valid('New', 'Contacted', 'Qualified', 'Lost').required().messages({
    'any.only': 'Invalid status selection',
    'any.required': 'Status is required',
  }),
  source: Joi.string().valid('Website', 'Instagram', 'Referral').required().messages({
    'any.only': 'Invalid source selection',
    'any.required': 'Source is required',
  }),
});
