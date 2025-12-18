import { Formik, Form } from "formik";
import {
  TextField,
  Button,
  Box,
} from "@mui/material";
import { productValidationSchema } from "./productFormSchema";
import { Product } from "@/types/product";

interface Props {
  initialValues: Omit<Product, "id">;
  onSubmit: (values: Omit<Product, "id">) => Promise<void>;
  submitLabel: string;
}

export function ProductForm({
  initialValues,
  onSubmit,
  submitLabel,
}: Props) {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={productValidationSchema}
      onSubmit={onSubmit}
    >
      {({
        values,
        handleChange,
        touched,
        errors,
        isSubmitting,
      }) => (
        <Form>
          <Box display="flex" flexDirection="column" gap={2}>
            <TextField
              name="title"
              label="Title"
              value={values.title}
              onChange={handleChange}
              error={touched.title && !!errors.title}
              helperText={touched.title && errors.title}
            />

            <TextField
              name="description"
              label="Description"
              multiline
              rows={3}
              value={values.description}
              onChange={handleChange}
              error={touched.description && !!errors.description}
              helperText={touched.description && errors.description}
            />

            <TextField
              name="price"
              label="Price"
              type="number"
              value={values.price}
              onChange={handleChange}
              error={touched.price && !!errors.price}
              helperText={touched.price && errors.price}
            />

            <TextField
              name="rating"
              label="Rating (1–5)"
              type="number"
              value={values.rating}
              onChange={handleChange}
              error={touched.rating && !!errors.rating}
              helperText={touched.rating && errors.rating}
            />

            <TextField
              name="category"
              label="Category"
              value={values.category}
              onChange={handleChange}
              error={touched.category && !!errors.category}
              helperText={touched.category && errors.category}
            />

            <TextField
              name="thumbnail"
              label="Thumbnail URL"
              value={values.thumbnail}
              onChange={handleChange}
              error={touched.thumbnail && !!errors.thumbnail}
              helperText={touched.thumbnail && errors.thumbnail}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
            >
              {submitLabel}
            </Button>
          </Box>
        </Form>
      )}
    </Formik>
  );
}
