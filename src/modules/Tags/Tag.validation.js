import Joi from "joi";

// Create Tag Validation
export const TagValidation = Joi.object({
  name: Joi.string().trim().min(2).max(50).required().messages({
    "string.empty": "Tag name is required",
    "string.min": "Tag name must be at least 2 characters",
    "string.max": "Tag name cannot exceed 50 characters",
    "any.required": "Tag name is required",
  }),
});
