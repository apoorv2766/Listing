import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadProducts } from "@/store/productSlice";
import type { RootState, AppDispatch } from "@/store";

export function usePaginatedProducts() {
  const dispatch = useDispatch<AppDispatch>();

  const {
    products,
    total,
    page,
    limit,
    skip,
    search,
    category,
    loading,
  } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch, page, search, category]);

  return {
    products,
    total,
    page,
    limit,
    skip,
    search,
    category,
    loading,
  };
}
