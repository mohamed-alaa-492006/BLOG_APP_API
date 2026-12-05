import Joi from "joi";

// Create Category Validation
export const CreateCategoryValidation = Joi.object({
  name: Joi.string().trim().min(2).max(50).required().messages({
    "string.empty": "Category name is required",
    "string.min": "Category name must be at least 2 characters",
    "string.max": "Category name cannot exceed 50 characters",
    "any.required": "Category name is required",
  }),

  description: Joi.string().trim().min(10).max(250).allow("").optional(),
});

// Update Category Validation
export const UpdateCategoryValidation = Joi.object({
  name: Joi.string().trim().min(2).max(50),

  description: Joi.string().trim().min(10).max(250).allow(""),
}).min(1);
