import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: "p1",
      name: "Sample Product A",
      description: "Example product",
      sku: "SKU001",
      category: "General",
      costPrice: 500,
      sellPrice: 700,
      stock: 45,
    },
    {
      id: "p2",
      name: "Sample Product B",
      description: "Another example",
      sku: "SKU002",
      category: "Electronics",
      costPrice: 1200,
      sellPrice: 1800,
      stock: 12,
    },
  ],
};

const slice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload;
    },
    addProduct(state, action) {
      state.products.unshift(action.payload);
    },
    updateProduct(state, action) {
      const idx = state.products.findIndex((p) => p.id === action.payload.id);
      if (idx >= 0) state.products[idx] = action.payload;
    },
    removeProduct(state, action) {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
  },
});

export const { setProducts, addProduct, updateProduct, removeProduct } = slice.actions;
export default slice.reducer;
