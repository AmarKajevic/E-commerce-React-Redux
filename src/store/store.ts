import {configureStore} from "@reduxjs/toolkit";
import sidebarReducer from "./SidebarSlice";
import categoryReducer from "./categorySlice"
import productReducer from "./productSlice"
import cartSlice from "./cartSlice"
import searchSlice from"./searchSlice"

const store = configureStore({
  reducer: {
    sidebar: sidebarReducer,
    category: categoryReducer,
    product: productReducer,
    cart: cartSlice,
    search: searchSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


export default store;