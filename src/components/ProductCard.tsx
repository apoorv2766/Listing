import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { Product } from "@/types/product";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card>
      <CardMedia
        component="img"
        height="160"
        image={product.thumbnail}
        alt={product.title}
      />
      <CardContent>
        <Typography variant="h6">
          {product.title}
        </Typography>
        <Typography variant="body2">
          ₹{product.price}
        </Typography>

        <Link href={`/products/${product.id}/edit`}>
          <Button size="small">Edit</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
