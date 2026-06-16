// categorySlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../utils/apiURL";
import { STATUS } from "../utils/status";
import type { RootState } from "./store";

// ✅ TIPOVI
type CategoryState = {
  categories: string[];
  categoriesStatus: string;
  categoryProducts: any[];
  categoryProductsStatus: string;
};

const initialState: CategoryState = {
  categories: [],
  categoriesStatus: STATUS.IDLE,
  categoryProducts: [],
  categoryProductsStatus: STATUS.IDLE,
};

// ✅ THUNKOVI
export const fetchAsyncCategories = createAsyncThunk<string[]>(
  "categories/fetch",
  async () => {
    const response = await fetch(`${BASE_URL}products/categories`);
    const data = await response.json();

    // 🔥 zaštita od različitog API shape-a
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.categories)) return data.categories;

    throw new Error("Invalid categories response");
  }
);



export const fetchAsyncProductsOfCategory = createAsyncThunk<
  any[],
  string
>("category-products/fetch", async (category) => {
  const response = await fetch(
    `${BASE_URL}products/category/${category}`
  );
  const data = await response.json();
  if(Array.isArray(data)) return data;
  if(Array.isArray(data.products)) return data.products;

});

// ✅ SLICE
const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsyncCategories.pending, (state) => {
        state.categoriesStatus = STATUS.LOADING;
      })
      .addCase(fetchAsyncCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.categoriesStatus = STATUS.SUCCEEDED;
      })
      .addCase(fetchAsyncCategories.rejected, (state) => {
        state.categoriesStatus = STATUS.FAILED;
      })

      .addCase(fetchAsyncProductsOfCategory.pending, (state) => {
        state.categoryProductsStatus = STATUS.LOADING;
      })
      .addCase(fetchAsyncProductsOfCategory.fulfilled, (state, action) => {
        state.categoryProducts = action.payload;
        state.categoryProductsStatus = STATUS.SUCCEEDED;
      })
      .addCase(fetchAsyncProductsOfCategory.rejected, (state) => {
        state.categoryProductsStatus = STATUS.FAILED;
      });
  },
});

// ✅ SELECTORS (tipizovani)
export const getAllCategories = (state: RootState) =>
  state.category.categories;

export const getAllProductsByCategory = (state: RootState) =>
  state.category.categoryProducts;

export const getCategoryProductsStatus = (state: RootState) =>
  state.category.categoryProductsStatus;

export default categorySlice.reducer;