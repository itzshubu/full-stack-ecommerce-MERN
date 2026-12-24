import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../config/apiClient.js";
import { logout } from "./Authslice";

export const fetchWishlist = createAsyncThunk("wishlist/fetch", async () => {
  const response = await apiClient.get("/user/wishlist");
  return response.data.wishlist;
});

/** Adds the product to the wishlist, or removes it if it is already there */
export const toggleFav = createAsyncThunk("wishlist/toggle", async (product, { getState }) => {
  // The pending reducer has already flipped the item, so state holds the new value
  const isFav = getState().MyFav.favproducts.some((p) => p.productId === product.productId);
  const url = `/user/wishlist/${product.productId}`;
  await (isFav ? apiClient.put(url) : apiClient.delete(url));
});

const flip = (state, product) => {
  const index = state.favproducts.findIndex((p) => p.productId === product.productId);
  if (index >= 0) state.favproducts.splice(index, 1);
  else state.favproducts.push(product);
};

const initialState = { favproducts: [], status: "idle" };

export const FavSlice = createSlice({
  name: "MyFav",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.favproducts = action.payload || [];
      })
      .addCase(fetchWishlist.rejected, (state) => {
        state.status = "failed";
      })
      // Update the heart immediately, and undo it if the server call fails
      .addCase(toggleFav.pending, (state, action) => flip(state, action.meta.arg))
      .addCase(toggleFav.rejected, (state, action) => flip(state, action.meta.arg))
      .addCase(logout, () => initialState);
  },
});

export default FavSlice.reducer;
