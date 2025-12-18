import { Container, Typography, CircularProgress, Box } from "@mui/material";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ProductForm } from "@/components/ProductForm";
import { fetchProductById, updateProduct } from "@/services/productApi";
import { Product } from "@/types/product";
import { toast } from "react-toastify";

export default function EditProductPage() {
  const router = useRouter();
  const { id } = router.query;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetchProductById(Number(id))
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Typography align="center" mt={6}>
        Product not found
      </Typography>
    );
  }

  const handleSubmit = async (
    values: Omit<Product, "id">
  ) => {
    await updateProduct(product.id, values);
    toast.success("Product updated successfully");
    router.push("/products");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ my: 3 }}>
        Edit Product
      </Typography>

      <ProductForm
        initialValues={{
          title: product.title,
          description: product.description,
          price: product.price,
          rating: product.rating,
          category: product.category,
          thumbnail: product.thumbnail,
        }}
        onSubmit={handleSubmit}
        submitLabel="Update Product"
      />
    </Container>
  );
}
