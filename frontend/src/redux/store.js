
import { combineReducers } from '@reduxjs/toolkit';
import userReducer from '../slice/userSlice';
import checkOutReducer from '../slice/checkout'

export const rootReducer = combineReducers({
  user: userReducer, // ✅ correct
  checkout: checkOutReducer,
});
