import Joi from "joi";

export const CreatePostValidation = Joi.object({
  title: Joi.string().trim().min(3).max(150).required(),
  content: Joi.string().min(100).required(),
  category: Joi.string().hex().length(24).required(),
  CoverImage: Joi.string(),
  tags: Joi.array().items(Joi.string().hex().length(24)).default([]),
  status: Joi.string().valid("draft", "published").default("draft"),
});

export const UpdatePostValidation = Joi.object({
  id: Joi.string().hex().length(24).required(),
  title: Joi.string().min(3),
  content: Joi.string(),
  category: Joi.string().hex().length(24),
  tags: Joi.array().items(Joi.string().hex().length(24)),
  status: Joi.string().valid("draft", "published"),
  CoverImage: Joi.string(),
});
