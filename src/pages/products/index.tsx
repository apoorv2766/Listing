import Link from "next/link";
import {
  Container,
  Typography,
  Button,
  Grid,
  Box,
  CircularProgress,
} from "@mui/material";

import { usePersistedState } from "@/hooks/usePersistedState";
import { usePaginatedProducts } from "@/hooks/usePaginatedProducts";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductCard } from "@/components/ProductCard";
import { PaginationControls } from "@/components/PaginationControls";
import { ProductSkeleton } from "@/components/ProductSkeleton";


export default function ProductsPage() {
  // restore page/search/category from URL on load
  usePersistedState();

  // get data from Redux via custom hook
  const {
    products,
    loading,
    total,
    page,
    limit,
  } = usePaginatedProducts();

  return (
    <Container maxWidth="lg">
    
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        sx={{ my: 3 }}
      >
        <Typography variant="h4">
          Products
        </Typography>

        <Link href="/products/add" passHref>
          <Button variant="contained">
            Add Product
          </Button>
        </Link>
      </Box>

        {/* ---- filetr ---- */}
      <ProductFilters />

      {/* ---- loading ------ */}
      {loading && (
        <Box display="flex" justifyContent="center" mt={6}>
          <CircularProgress />
        </Box>
      )}

      {/* ----- enpty staete ---------- */}
      {!loading && products.length === 0 && (
        <Typography align="center" mt={10}>
          No products found
        </Typography>
      )}

      {/* ----product grid---------- */}
      {!loading && products.length > 0 && (
        <>
          <Grid container spacing={2} mt={1}>
            {products.map((product : any) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={product.id}
              >
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

          {/* ----pagination---------- */}
          <PaginationControls
            page={page}
            total={total}
            limit={limit}
          />
        </>
      )}
    </Container>
  );
}
