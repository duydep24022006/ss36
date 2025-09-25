import { configureStore } from "@reduxjs/toolkit";
import task from "./slice/taskSlice";
const store = configureStore({
  reducer: { task: task },
});
export default store;
