import axios from "axios";
import { Product, ProductResponse, Category } from "@/types/product";


const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const fetchProducts = async (
  limit: number,
  skip: number
): Promise<ProductResponse> => {
  const { data } = await api.get(`/products`, {
    params: { limit, skip },
  });
  return data;
};

export const searchProducts = async (
  query: string,
  limit: number,
  skip: number
): Promise<ProductResponse> => {
  const { data } = await api.get(`/products/search`, {
    params: { q: query, limit, skip },
  });
  return data;
};


export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await api.get("/products/categories");
  return data;
};



export const fetchProductsByCategory = async (
  category: string,
  limit: number,
  skip: number
): Promise<ProductResponse> => {
  const { data } = await api.get(
    `/products/category/${category}`,
    { params: { limit, skip } }
  );
  return data;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const addProduct = async (
  payload: Omit<Product, "id">
): Promise<Product> => {
  const { data } = await api.post(`/products/add`, payload);
  return data;
};


export const updateProduct = async (
  id: number,
  payload: Partial<Product>
): Promise<Product> => {
  const { data } = await api.put(`/products/${id}`, payload);
  return data;
};




