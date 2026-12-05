import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name must be at most 50 characters",
    "any.required": "Name is required",
  }),

  email: Joi.string().trim().lowercase().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(8).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 8 characters",
    "any.required": "Password is required",
  }),
});

// validations/user.validation.js
export const updateUserSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
  name: Joi.string().trim().min(2).max(50),
  email: Joi.string().trim().lowercase().email(),
  password: Joi.string().min(8),
  avatar: Joi.string(),
});
