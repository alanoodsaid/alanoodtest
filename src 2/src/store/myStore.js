import { configureStore } from "@reduxjs/toolkit";
import mySlice from "../slice/mySlice";

const myStore = configureStore({
  reducer: {
    myReducer: mySlice,
  },
});

export default myStore;
