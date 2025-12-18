import * as Yup from "yup";

export const productValidationSchema = Yup.object({
  title: Yup.string()
    .min(3, "Minimum 3 characters")
    .required("Title is required"),

  description: Yup.string()
    .min(10, "Minimum 10 characters")
    .required("Description is required"),

  price: Yup.number()
    .positive("Must be a positive number")
    .required("Price is required"),

  rating: Yup.number()
    .min(1)
    .max(5)
    .required("Rating is required"),

  category: Yup.string().required("Category is required"),

  thumbnail: Yup.string()
    .url("Must be a valid URL")
    .required("Thumbnail URL is required"),
});
