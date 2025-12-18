import { Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { setPage } from "@/store/productSlice";
import type { AppDispatch } from "@/store";

interface Props {
  page: number;
  total: number;
  limit: number;
}

export function PaginationControls({
  page,
  total,
  limit,
}: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const isPrevDisabled = page === 1;
  const isNextDisabled = page * limit >= total;

  return (
    <Box display="flex" justifyContent="center" mt={4} gap={2}>
      <Button
        disabled={isPrevDisabled}
        onClick={() => dispatch(setPage(page - 1))}
      >
        Previous
      </Button>

      <Button
        disabled={isNextDisabled}
        onClick={() => dispatch(setPage(page + 1))}
      >
        Next
      </Button>
    </Box>
  );
}
