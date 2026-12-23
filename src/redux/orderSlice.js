
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [
    {
      id: 1,
      number: "ORD-001",
      customer: "Amine El Fassi",
      dishes: ["Grilled Salmon", "Caesar Salad"],
      quantity: 2,
      total: 220,
      status: "Preparing",
      date: "2026-12-12"
    },
    {
      id: 2,
      number: "ORD-002",
      customer: "Sara Benali",
      dishes: ["Chocolate Fondant"],
      quantity: 1,
      total: 65,
      status: "Completed",
      date: "2026-12-12"
    }
  ]
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder: (state, action) => {
      state.orders.push({
        id: state.orders.length + 1,
        number: `ORD-${String(state.orders.length + 1).padStart(3, "0")}`,
        ...action.payload
      });
    },

    updateOrder: (state, action) => {
      const index = state.orders.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.orders[index] = action.payload;
      }
    },

    deleteOrder: (state, action) => {
      state.orders = state.orders.filter(
        (item) => item.id !== action.payload
      );
    },

    setOrders: (state, action) => {
      state.orders = action.payload;
    }
  }
});

export const { addOrder, updateOrder, deleteOrder, setOrders } = orderSlice.actions;
export default orderSlice.reducer;
