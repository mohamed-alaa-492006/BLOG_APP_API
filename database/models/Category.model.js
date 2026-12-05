import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      minlength: 10,
      maxlength: 250,
      default: "",
    },
  },
  { timestamps: true },
);

export const CategoryModel = mongoose.model("Category", CategorySchema);
