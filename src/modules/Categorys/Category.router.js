import express from "express";
import * as category from "./Category.controller.js";
import { validation } from "../../middleware/validation.js";
import {
  CreateCategoryValidation,
  // UpdateCategoryValidation,
} from "./Category.validation.js";
import { ProtectedRoutes, AllowedTo } from "../auth/Auth.controller.js";
import { PostRouter } from "../Posts/Post.router.js";

export const CategoryRouter = express.Router();

CategoryRouter.use("/:categoryId/posts", PostRouter);

CategoryRouter.route("/")

  .post(
    ProtectedRoutes,
    AllowedTo("admin"),
    validation(CreateCategoryValidation),
    category.CreateCategory,
  )
  .get(category.AllCategory);

CategoryRouter.route("/:id")

  .get(category.OneCategory)
  .put(
    ProtectedRoutes,
    AllowedTo("admin"),
    // validation(UpdateCategoryValidation),
    category.UpdateCategory,
  )
  .delete(ProtectedRoutes, AllowedTo("admin"), category.DeleteCategory);
