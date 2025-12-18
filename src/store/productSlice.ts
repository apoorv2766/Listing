import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/product";
import {
  fetchProducts,
  searchProducts,
  fetchProductsByCategory,
} from "@/services/productApi";

interface ProductState {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  skip: number;
  search: string;
  category: string | null;
  loading: boolean;
}

const initialState: ProductState = {
  products: [],
  total: 0,
  page: 1,
  limit: 12,
  skip: 0,
  search: "",
  category: null,
  loading: false,
};

//async thunk to load product

export const loadProducts = createAsyncThunk(
  "product/loadProducts",
  async (_, { getState }) => {
    const state = getState() as { product: ProductState };
    const { limit, skip, search, category } = state.product;

    if (search) {
      return await searchProducts(search, limit, skip);
    }

    if (category) {
      return await fetchProductsByCategory(category, limit, skip);
    }

    return await fetchProducts(limit, skip);
  }
);

//slice

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
      state.skip = (action.payload - 1) * state.limit;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
      state.skip = 0;
    },
    setCategory(state, action: PayloadAction<string | null>) {
      state.category = action.payload;
      state.page = 1;
      state.skip = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(loadProducts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setPage, setSearch, setCategory } = productSlice.actions;

export default productSlice.reducer;
