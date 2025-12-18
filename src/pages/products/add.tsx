import { Container, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { ProductForm } from "@/components/ProductForm";
import { addProduct } from "@/services/productApi";
import { Product } from "@/types/product";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddProductPage() {
  const router = useRouter();

  const initialValues: Omit<Product, "id"> = {
    title: "",
    description: "",
    price: 0,
    rating: 1,
    category: "",
    thumbnail: "",
  };

  const handleSubmit = async (values: Omit<Product, "id">) => {
    await addProduct(values);
    toast.success("Product added successfully");
    router.push("/products");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ my: 3 }}>
        Add Product
      </Typography>

      <ProductForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitLabel="Add Product"
      />
    </Container>
  );
}
