import { create } from 'zustand';

// We Pass in a callback function that set method 'set'
export const useStore = create((set) => ({
  // Define State + Initial Value
  count: 0,

  // The Actions: function describe how to change state
  reset: () => set({ count: 0 }),

  increment: () => set((prev) => ({ count: prev.count + 1 })),

  decrement: () => set((prev) => ({ count: prev.count - 1 })),

  increaseByTen: () => set((prev) => ({ count: prev.count + 10 })),
}));
