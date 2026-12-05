import express from "express";
import * as post from "./Post.controller.js";
import { validation } from "../../middleware/validation.js";
import {
  CreatePostValidation,
  UpdatePostValidation,
} from "./Post.validation.js";
import { UploadSingleFile } from "../../middleware/FileUploads.js";
import { AllowedTo, ProtectedRoutes } from "../auth/Auth.controller.js";

export const PostRouter = express.Router({ mergeParams: true });

PostRouter.route("/")

  .post(
    ProtectedRoutes,
    AllowedTo("user", "admin"),
    UploadSingleFile("CoverImage", "post"),
    validation(CreatePostValidation),
    post.CreatePost,
  )
  .get(post.AllPosts);

PostRouter.route("/:id")
  .get(post.OnePost)
  .put(
    ProtectedRoutes,
    AllowedTo("user", "admin"),
    UploadSingleFile("CoverImage", "post"),
    validation(UpdatePostValidation),
    post.UpdatePost,
  )
  .delete(ProtectedRoutes, AllowedTo("user", "admin"), post.DeletePost);
