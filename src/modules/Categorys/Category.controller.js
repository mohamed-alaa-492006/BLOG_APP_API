import slugfiy from "slugify";
import { CategoryModel } from "../../../database/models/Category.model.js";
import { catchError } from "../../middleware/CatchError.js";
import { AppError } from "../../utils/AppError.js";
import { ApiFature } from "../../utils/APIFeatures.js";

// create category
const CreateCategory = catchError(async (req, res, next) => {
  req.body.slug = slugfiy(req.body.name);
  const category = new CategoryModel(req.body);
  await category.save();
  res.json({
    message: "success createCategory",
    category,
  });
});
// getall category

const AllCategory = catchError(async (req, res, next) => {
  let apiFature = new ApiFature(CategoryModel.find(), req.query)
    .paginate()
    .filter();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_allcategorys",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});

// getsingle category
const OneCategory = catchError(async (req, res, next) => {
  const { id } = req.params;
  const category = await CategoryModel.findById(id);
  if (!category) return next(new AppError("category Not Foun", 404));
  res.json({
    message: "success oneCategorys",
    category,
  });
});

// update category
const UpdateCategory = catchError(async (req, res, next) => {
  const { id } = req.params;
  if (req.body.name) {
    req.body.slug = slugfiy(req.body.name);
  }
  const category = await CategoryModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!category) return next(new AppError("category Not Found", 404));
  res.json({
    message: "success updateCategorys",
    category,
  });
});

// delete category
const DeleteCategory = catchError(async (req, res, next) => {
  const { id } = req.params;
  const category = await CategoryModel.findByIdAndDelete(id);
  if (!category) return next(new AppError("category Not Found", 404));
  res.json({
    message: "success deleteCategorys",
    category,
  });
});

export {
  CreateCategory,
  AllCategory,
  OneCategory,
  UpdateCategory,
  DeleteCategory,
};
