import express from "express";
import * as users from "./User.controller.js";
import { validation } from "../../middleware/validation.js";
import { createUserSchema, updateUserSchema } from "./User.validation.js";
import { AllowedTo } from "../auth/Auth.controller.js";
import { ProtectedRoutes } from "../auth/Auth.controller.js";
export const UserRouter = express.Router();

UserRouter.route("/")
  .post(
    ProtectedRoutes,
    AllowedTo("admin"),
    validation(createUserSchema),
    users.CreateUser,
  )
  .get(users.AllUsers);

UserRouter.route("/:id")
  .get(users.OneUser)
  .put(
    ProtectedRoutes,
    AllowedTo("admin"),
    validation(updateUserSchema),
    users.UpdateUser,
  )
  .delete(ProtectedRoutes, AllowedTo("admin"), users.DeleteUser);

// UserRouter.patch("/ChangePassword/:id/", users.ChangePassword);
