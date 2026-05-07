import { createSlice } from '@reduxjs/toolkit';

export const counterSlice = createSlice({
  name: 'counter', // the internal identifier for this Slice
  initialState: { value: 0 },
  reducers: {
    // These are Reducers. RTK automatically generate "Actions" based on Reducers
    reset: (state) => {
      state.value = 0;
    },

    increase: (state) => {
      state.value += 1; // Immer handle immutability behind the scene/under the hood
    },

    decrease: (state) => {
      state.value -= 1;
    },

    // Reducers can accept additional data (payloads)
    incrementByValue: (state, action) => {
      state.value += action.payload;
    },
  },
});

// To use Actions: We must export the generated Actions
export const { reset, increase, decrease, incrementByValue } = counterSlice.actions;

// We export the reducers to wire it into the main store
export default counterSlice.reducer;
