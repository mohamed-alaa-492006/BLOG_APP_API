import { CategoryRouter } from "./Categorys/Category.router.js";
import { globalErrorMiddleware } from "../middleware/GloableError.js";
import { AppError } from "../utils/AppError.js";
import { TagRouter } from "./Tags/Tag.router.js";
import { PostRouter } from "./Posts/Post.router.js";
import { UserRouter } from "./Users/User.router.js";
import { AuthRouter } from "./auth/Auth.router.js";

export function init(app) {
  app.get("/", (req, res) => {
    res.status(200).json({
      message: "BLOG API is running successfully",
    });
  });

  //   paths
  app.use("/api/v1/categorys", CategoryRouter);
  app.use("/api/v1/tags", TagRouter);
  app.use("/api/v1/posts", PostRouter);
  app.use("/api/v1/users", UserRouter);
  app.use("/api/v1/auths", AuthRouter);

  // handle routes
  app.use((req, res, next) => {
    next(
      new AppError(
        "invalid url can't access this endPoint " + req.originalUrl,
        404,
      ),
    );
  });
  // global error handler
  app.use(globalErrorMiddleware);
}
