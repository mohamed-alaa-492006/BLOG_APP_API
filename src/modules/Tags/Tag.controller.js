import { TagModel } from "../../../database/models/Tag.model.js";
import { catchError } from "../../middleware/CatchError.js";
import { ApiFature } from "../../utils/APIFeatures.js";
import { AppError } from "../../utils/AppError.js";
import slugify from "slugify";
// create Tag
const CreateTag = catchError(async (req, res, next) => {
  req.body.slug = slugify(req.body.name);
  const tag = new TagModel(req.body);
  await tag.save();
  res.json({
    message: "success createTag",
    tag,
  });
});

// allTags
const AllTags = catchError(async (req, res, next) => {
  let apiFature = new ApiFature(TagModel.find(), req.query).paginate().filter();
  let result = await apiFature.mongooseQuery;
  res.json({
    message: "success_alltags",
    PAGE_NUMBER: apiFature.PAGE_NUMBER,
    result,
  });
});
// singleTags
const OneTag = catchError(async (req, res, next) => {
  const { id } = req.params;
  const tag = await TagModel.findById(id);
  if (!tag) return next(new AppError("tag Not Foud", 404));
  res.json({
    message: "success singleTags",
    tag,
  });
});

// updateTags
const UpdateTag = catchError(async (req, res, next) => {
  const { id } = req.params;
  req.body.slug = slugify(req.body.name);
  const tag = await TagModel.findByIdAndUpdate(id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!tag) return next(new AppError("tag Not Foud", 404));
  res.json({
    message: "success updateTags",
    tag,
  });
});

// deleteTags
const DeleteTag = catchError(async (req, res, next) => {
  const { id } = req.params;
  const tag = await TagModel.findByIdAndDelete(id);
  if (!tag) return next(new AppError("tag Not Foud", 404));
  res.json({
    message: "success deleteTags",
    tag,
  });
});

export { CreateTag, AllTags, OneTag, UpdateTag, DeleteTag };
