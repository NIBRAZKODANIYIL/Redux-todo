import { createSlice } from "@reduxjs/toolkit";

const todoslice = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addtodo: (state, action) => {
      state.push(action.payload);
    },
    deletetodo: (state, action) => {
      state.splice(action.payload, 1);
    },
    edittodo: (state, action) => {
      const { index, newValue } = action.payload;
      state[index] = newValue;
    },
  },
});

export const { addtodo, deletetodo, edittodo } = todoslice.actions;

export default todoslice.reducer;
