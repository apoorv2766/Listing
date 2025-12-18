# 📦 Product Management Dashboard

A responsive product management dashboard built with **Next.js**, **TypeScript**, **Redux Toolkit**, and **Material UI**.  
The application uses the public **DummyJSON API** to demonstrate pagination, search, filtering, and product management workflows.

---

## 🚀 Features

### Product Listing
- Responsive grid layout
- Pagination with Next / Previous controls
- Skeleton loaders during data fetch
- Empty state handling

### Search
- Product search with 400ms debounce
- Pagination resets on search
- “No results found” state

### Category Filter
- Categories fetched from API
- Filter products using category slug
- Pagination resets on category change

### State Persistence
- Page number, search term, and category persist:
  - On browser refresh
  - When navigating back from Edit page
- Implemented using **URL query parameters + Redux**

### Add Product
- Form built with **Formik + Yup**
- Field-level validation
- POST request to DummyJSON API
- Success toast notification
- Redirect to product listing

### Edit Product
- Pre-filled form with existing product data
- PUT request to update product
- Success toast notification
- Redirect to product listing
- Preserves list state on return

### UI Enhancements
- Skeleton loaders using Material UI
- Toast notifications using `react-toastify`
- Clean and responsive UI

---

## 🧠 Tech Stack

- Next.js (Pages Router)
- TypeScript
- Redux Toolkit
- Material UI (MUI)
- Formik + Yup
- Axios
- react-toastify

---

## 📂 Folder Structure

src/
├─ pages/
│ ├─ products/
│ │ ├─ index.tsx
│ │ ├─ add.tsx
│ │ └─ [id]/edit.tsx
│ └─ _app.tsx
│
├─ components/
│ ├─ ProductCard.tsx
│ ├─ ProductFilters.tsx
│ ├─ PaginationControls.tsx
│ ├─ ProductForm.tsx
│ ├─ ProductSkeleton.tsx
│ └─ productFormSchema.ts
│
├─ hooks/
│ ├─ useDebouncedValue.ts
│ ├─ usePaginatedProducts.ts
│ └─ usePersistedState.ts
│
├─ services/
│ └─ productApi.ts
│
├─ store/
│ ├─ index.ts
│ └─ productSlice.ts
│
└─ types/
└─ product.ts


---

## 🔧 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd product-dashboard

npm install

npm run dev

http://localhost:3000


🌐 API Used

All data is fetched from the public DummyJSON API:

Products: https://dummyjson.com/products

Search: https://dummyjson.com/products/search

Categories: https://dummyjson.com/products/categories

Add Product: https://dummyjson.com/products/add

Update Product: https://dummyjson.com/products/{id}

Note: DummyJSON returns mocked responses.
Added or edited products do not persist in the listing.

📌 Notes

Redux is used for global state management

URL query parameters are used for state persistence

Custom hooks are used to keep components clean and reusable

UI focuses on usability and clarity

