import { createSlice, current, nanoid } from "@reduxjs/toolkit"

const initialState = {
  todos: JSON.parse(localStorage.getItem('todos')) ? JSON.parse(localStorage.getItem('todos')) : []
}

const Slick = createSlice({
  name: "todoSlice",
  initialState,
  reducers: {
    addTodos: (state, action) => {
      const data = {
        id: nanoid(),
        name: action.payload
      }
      state.todos.push(data);
      let todosData = JSON.stringify(current(state.todos))
      localStorage.setItem('todos', todosData)
    }
  }
})

export const {addTodos} = Slick.actions
export default Slick.reducer