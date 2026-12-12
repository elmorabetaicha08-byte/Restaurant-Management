
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  inventory: [
    { id: 1, name: "Salmon", category: "Seafood", quantity: 15, unit: "kg", minimum: 5 },
    { id: 2, name: "Tomatoes", category: "Vegetables", quantity: 30, unit: "kg", minimum: 10 },
    { id: 3, name: "Olive Oil", category: "Ingredients", quantity: 8, unit: "L", minimum: 5 },
    { id: 4, name: "Chocolate", category: "Ingredients", quantity: 3, unit: "kg", minimum: 5 }
  ]
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addInventory: (state, action) => {
      state.inventory.push({ id: Date.now(), ...action.payload });
    },

    updateInventory: (state, action) => {
      const index = state.inventory.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) state.inventory[index] = action.payload;
    },

    deleteInventory: (state, action) => {
      state.inventory = state.inventory.filter(
        (item) => item.id !== action.payload
      );
    },

    setInventory: (state, action) => {
      state.inventory = action.payload;
    }
  }
});

export const {
  addInventory,
  updateInventory,
  deleteInventory,
  setInventory
} = inventorySlice.actions;

export default inventorySlice.reducer;
