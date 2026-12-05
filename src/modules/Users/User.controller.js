import { UserModel } from "../../../database/models/User.model.js";
import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/APIFeatures.js";
// create user
const CreateUser = catchError(async (req, res, next) => {
  const { email } = req.body;
  const user = await UserModel.findOne({ email });
  if (user) return next(new AppError("User already Exit", 404));
  let result = new UserModel(req.body);
  await result.save();
  res.json({
    message: "success create user",
    result,
  });
});

// all users
const AllUsers = catchError(async (req, res, next) => {
  let apiFature = new ApiFature(UserModel.find(), req.query)
    .paginate()
    .filter();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_allusers",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// single user
const OneUser = catchError(async (req, res, next) => {
  const { id } = req.params;
  const user = await UserModel.findById(id);
  if (!user) return next(new AppError("user Not Found", 404));
  res.json({
    message: "success one user",
    user,
  });
});

// update user
const UpdateUser = catchError(async (req, res, next) => {
  const { id } = req.params;
  const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
  if (!user) return next(new AppError("user Not Found", 404));
  res.json({
    message: "success update user",
    user,
  });
});

// delete user
const DeleteUser = catchError(async (req, res, next) => {
  const { id } = req.params;
  const user = await UserModel.findByIdAndDelete(id);
  if (!user) return next(new AppError("user Not Found", 404));
  res.json({
    message: "success delete user",
    user,
  });
});

// ChangePassword
// const ChangePassword = catchError(async (req, res, next) => {
//   const { id } = req.params;
//   req.body.PasswordChangedAt = Date.now();
//   let user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
//   if (!user) return next(new AppError("User NOt Found", 404));
//   res.json({ message: "success_ChangePassword", user });
// });

export {
  CreateUser,
  OneUser,
  AllUsers,
  UpdateUser,
  DeleteUser,
  //   ChangePassword,
};
