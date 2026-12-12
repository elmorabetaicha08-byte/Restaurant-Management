
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  customers: [
    {
      id: 1,
      name: "Amine El Fassi",
      phone: "+212 6 12 34 56 78",
      email: "amine@example.com",
      history: "12 commandes"
    },
    {
      id: 2,
      name: "Sara Benali",
      phone: "+212 6 22 33 44 55",
      email: "sara@example.com",
      history: "8 commandes"
    },
    {
      id: 3,
      name: "Youssef Alaoui",
      phone: "+212 6 33 44 55 66",
      email: "youssef@example.com",
      history: "5 commandes"
    }
  ]
};

const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    addCustomer: (state, action) => {
      state.customers.push({
        id: Date.now(),
        ...action.payload
      });
    },

    updateCustomer: (state, action) => {
      const index = state.customers.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.customers[index] = action.payload;
      }
    },

    deleteCustomer: (state, action) => {
      state.customers = state.customers.filter(
        (item) => item.id !== action.payload
      );
    },

    setCustomers: (state, action) => {
      state.customers = action.payload;
    }
  }
});

export const {
  addCustomer,
  updateCustomer,
  deleteCustomer,
  setCustomers
} = customerSlice.actions;

export default customerSlice.reducer;
