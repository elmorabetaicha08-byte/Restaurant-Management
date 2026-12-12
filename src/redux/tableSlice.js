
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tables: [
    { id: 1, number: 1, capacity: 2, status: "Available" },
    { id: 2, number: 2, capacity: 4, status: "Occupied" },
    { id: 3, number: 3, capacity: 6, status: "Reserved" },
    { id: 4, number: 4, capacity: 4, status: "Available" },
    { id: 5, number: 5, capacity: 2, status: "Occupied" },
    { id: 6, number: 6, capacity: 8, status: "Available" }
  ]
};

const tableSlice = createSlice({
  name: "tables",
  initialState,
  reducers: {
    addTable: (state, action) => {
      state.tables.push({ id: Date.now(), ...action.payload });
    },

    updateTable: (state, action) => {
      const index = state.tables.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) state.tables[index] = action.payload;
    },

    deleteTable: (state, action) => {
      state.tables = state.tables.filter(
        (item) => item.id !== action.payload
      );
    },

    setTables: (state, action) => {
      state.tables = action.payload;
    }
  }
});

export const { addTable, updateTable, deleteTable, setTables } = tableSlice.actions;
export default tableSlice.reducer;
