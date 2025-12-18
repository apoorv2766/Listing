import { TextField, MenuItem, Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setSearch, setCategory } from "@/store/productSlice";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { fetchCategories } from "@/services/productApi";
import type { AppDispatch } from "@/store";
import { Category } from "@/types/product";

export function ProductFilters() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 400);

  const [categories, setCategories] = useState<Category[]>([]);

  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSelectedCategory(value);
    dispatch(setCategory(value || null));
  };

  return (
    <Box display="flex" gap={2} mb={3}>
      <TextField
        label="Search products"
        fullWidth
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <TextField
        select
        label="Category"
        value={selectedCategory}
        onChange={handleCategoryChange}
        sx={{ minWidth: 200 }}
      >
        <MenuItem value="">All</MenuItem>
        {categories.map((cat) => (
          <MenuItem key={cat.slug} value={cat.slug}>
            {cat.name}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}
