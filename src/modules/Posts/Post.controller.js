import { PostModel } from "../../../database/models/Post.model.js";
import slugify from "slugify";
import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/APIFeatures.js";
// createPost
const CreatePost = catchError(async (req, res) => {
  req.body.slug = slugify(req.body.title);
  req.body.author = req.user._id;
  req.body.CoverImage = req.file.filename;
  let result = new PostModel(req.body);
  await result.save();
  res.json({
    message: "success",
    result,
  });
});

// allPost
const AllPosts = catchError(async (req, res, next) => {
  let apiFature = new ApiFature(
    PostModel.find()
      .populate("author", "name ")
      .populate("category", "name slug")
      .populate("tags", "name slug")
      .select("-content -__v")
      .populate("tags", "name slug -_id")
      .populate("category", "name slug -_id"),
    req.query,
  )
    .paginate()
    .filter();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_allposts",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// singlePost
const OnePost = catchError(async (req, res, next) => {
  const { id } = req.params;
  let result = await PostModel.findById(id)
    .populate("author", "name ")
    .populate("category", "name slug")
    .populate("tags", "name slug")
    .populate("category", "name slug -_id");
  if (!result) return next(new AppError("PostNOt Found", 404));
  res.json({ message: "success_singlePost", result });
});

// updatePost
const UpdatePost = catchError(async (req, res, next) => {
  req.body.slug = slugify(req.body.title);
  if (req.body.CoverImage) {
    req.body.CoverImage = req.file.filename;
  }
  const { id } = req.params;
  let result = await PostModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!result) return next(new AppError("PostNOt Found", 404));
  res.json({ message: "success_updatePost", result });
});

// deletePost

const DeletePost = catchError(async (req, res, next) => {
  const { id } = req.params;
  const post = await PostModel.findByIdAndDelete(id);
  if (!post) return next(new AppError("post Not Found", 404));
  res.json({
    message: "success deletePost",
    post,
  });
});

export { CreatePost, AllPosts, OnePost, UpdatePost, DeletePost };
