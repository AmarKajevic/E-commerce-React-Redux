import{createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {BASE_URL} from "../utils/apiURL";
import {STATUS} from "../utils/status";
import type { RootState } from "./store";


export type Product = {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  images: string;
  description: string;
  rating: number;
  brand: string;
  stock: number;
  category?: string;
};

type ProductState = {
    products: Product[];
    productStatus:string;
    productSingle: Product | null;
    productSingleStatus: string;
}

const initialState: ProductState ={
    products: [],
    productStatus: STATUS.IDLE,
    productSingle: null,
    productSingleStatus: STATUS.IDLE,
}

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAsyncProducts.pending, (state) => {
            state.productStatus = STATUS.LOADING;
        })
        .addCase(fetchAsyncProducts.fulfilled, (state, action) => {
            state.products = action.payload;
            state.productStatus = STATUS.SUCCEEDED
        })
        .addCase(fetchAsyncProducts.rejected, (state) => {
            state.productStatus = STATUS.FAILED
        })
        .addCase(fetchAsyncProductSingle.pending, (state) => {
            state.productSingleStatus = STATUS.LOADING
        })
        .addCase(fetchAsyncProductSingle.fulfilled, (state, action) => {
            state.productSingle = action.payload
            state.productSingleStatus = STATUS.SUCCEEDED
        })
        .addCase(fetchAsyncProductSingle.rejected, (state) => {
            state.productSingleStatus = STATUS.FAILED;
        })
    }
})

export const fetchAsyncProducts = createAsyncThunk('products/fetch', async(limit: number) => {
    const response = await fetch(`${BASE_URL}products?limit=${limit}`)
    const data = await response.json();
    return data.products
});

export const fetchAsyncProductSingle = createAsyncThunk('product-single/fetch', async(id: string) => {
    const response = await fetch(`${BASE_URL}products/${id}`);
    const data = await response.json()
    return data;
})

export const getAllProducts = (state: RootState) => state.product.products;
export const getAllProductsStatus = (state: RootState) => state.product.productStatus
export const getProductSingle = (state: RootState) => state.product.productSingle;
export const getProductSingleStatus = (state: RootState) => state.product.productSingleStatus;

export default productSlice.reducer;