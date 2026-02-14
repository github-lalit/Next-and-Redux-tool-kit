
import { configureStore } from "@reduxjs/toolkit";
import usersReducers from "./slice"
import todosReducers from "./todoSlice"

const store = configureStore({
  reducer: {
    usersData: usersReducers,
    todosData: todosReducers
  }
})

export default store;