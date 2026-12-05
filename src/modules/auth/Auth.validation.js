import Joi from "joi";

export const signUpSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,30}$"))
    .required()
    .messages({
      "string.pattern.base":
        "Password must be 8-30 chars and include upper, lower case letters and a number",
    }),
});

export const signInSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
