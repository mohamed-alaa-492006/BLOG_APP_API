import express from "express";
import { SignIn, SignUp } from "./Auth.controller.js";
import { validation } from "../../middleware/validation.js";
import { signInSchema, signUpSchema } from "./Auth.validation.js";
// import { UploadSingleFile } from "../../middleware/FileUploads.js";
export const AuthRouter = express.Router();

AuthRouter.post(
  "/signup",
  // UploadSingleFile("avatar", "imgavatars"),
  validation(signUpSchema),
  SignUp,
);
AuthRouter.post("/signin", validation(signInSchema), SignIn);
