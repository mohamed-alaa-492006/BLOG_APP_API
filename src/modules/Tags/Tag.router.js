import express from "express";
import * as tag from "./Tag.controller.js";
import { validation } from "../../middleware/validation.js";
import { TagValidation } from "./Tag.validation.js";
import { AllowedTo, ProtectedRoutes } from "../auth/Auth.controller.js";

export const TagRouter = express.Router();

TagRouter.route("/")

  .post(
    ProtectedRoutes,
    AllowedTo("admin"),
    validation(TagValidation),
    tag.CreateTag,
  )
  .get(tag.AllTags);

TagRouter.route("/:id")

  .get(tag.OneTag)
  .put(
    ProtectedRoutes,
    AllowedTo("admin"),
    // validation(TagValidation),
    tag.UpdateTag,
  )
  .delete(ProtectedRoutes, AllowedTo("admin"), tag.DeleteTag);
