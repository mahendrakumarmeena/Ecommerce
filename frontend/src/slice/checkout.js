// checkoutSlice.js
import { createSlice } from "@reduxjs/toolkit";

const checkoutSlice = createSlice({
  name: "checkout",
  initialState: {
    cart: [],
    selectedAddress: null,
    paymentMethod: null,
  },
  reducers: {
    setCart: (state, action) => { 
      state.cart = action.payload 
    },
    setSelectedAddress: (state, action) => {
      console.log("data",action.payload)
      state.selectedAddress = action.payload;
    },
    setPayment: (state, action) => { 
      state.paymentMethod = action.payload 
    },
  }
});

export const { setCart, setSelectedAddress, setPayment } = checkoutSlice.actions;
export default checkoutSlice.reducer;
