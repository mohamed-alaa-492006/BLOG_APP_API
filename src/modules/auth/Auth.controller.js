import { UserModel } from "../../../database/models/User.model.js";
import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// SignUp

const SignUp = catchError(async (req, res, next) => {
  console.log("file:", req.file);
  console.log("body:", req.body);
  const { name, email, password } = req.body;
  const user = await UserModel.findOne({ email });
  if (user) {
    return next(new AppError("You already signed up", 400));
  }
  const newUser = await UserModel.create({
    name,
    email,
    password,
    avatar: req.file?.filename,
  });
  res.json({
    message: "SignUp success",
    user: newUser,
  });
});
//  SignIn

const SignIn = catchError(async (req, res, next) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new AppError("Incorrect email or password", 404));
  }
  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.SECRET_TOKEN,
  );
  res.json({
    message: "Login success",
    token,
  });
});

//  Protected Routes

const ProtectedRoutes = catchError(async (req, res, next) => {
  let { token } = req.headers;
  if (!token) return next(new AppError("TOKEN NOT Provided", 401));
  //  =============================================
  let decoded = await jwt.verify(token, process.env.SECRET_TOKEN);
  let user = await UserModel.findById(decoded.userId);
  if (!user) return next(new AppError("invalid token", 401));
  req.user = user;
  next();
});

// Allowed To

const AllowedTo = (...role) => {
  return catchError(async (req, res, next) => {
    if (!role.includes(req.user.role)) {
      return next(new AppError("You are not allowed", 403));
    }
    next();
  });
};

export { SignUp, SignIn, ProtectedRoutes, AllowedTo };
