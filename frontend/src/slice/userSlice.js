import { createSlice } from "@reduxjs/toolkit";


 const initialState = {
    user: null,
    loading: false,
  }
const userSlice = createSlice({
  name: "user",
  initialState :initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.user = action.payload;
    },
    clearUserDetails: (state) => {
      state.user = null;
    },
  },
});

export const { setUserDetails, clearUserDetails } = userSlice.actions; // ✅ important
export default userSlice.reducer;
