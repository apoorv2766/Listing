import { Card, CardContent, Skeleton } from "@mui/material";

export function ProductSkeleton() {
  return (
    <Card>
      <Skeleton variant="rectangular" height={160} />
      <CardContent>
        <Skeleton width="80%" height={28} />
        <Skeleton width="40%" />
      </CardContent>
    </Card>
  );
}
