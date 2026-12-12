
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  payments: [
    {
      id: 1,
      order: "ORD001",
      customer: "Amine El Fassi",
      customerEmail: "client@tapresto.com",
      amount: 250,
      method: "Cash",
      status: "Paid",
      date: "2026-12-15"
    },
    {
      id: 2,
      order: "ORD002",
      customer: "Sara Benali",
      customerEmail: "sara@example.com",
      amount: 420,
      method: "Card",
      status: "Pending",
      date: "2026-12-16"
    },
    {
      id: 3,
      order: "ORD003",
      customer: "Youssef Alaoui",
      customerEmail: "youssef@example.com",
      amount: 180,
      method: "Cash",
      status: "Paid",
      date: "2026-12-17"
    }
  ]
};

const paymentSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    addPayment: (state, action) => {
      state.payments.push(action.payload);
    },

    updatePayment: (state, action) => {
      const index = state.payments.findIndex(
        payment => payment.id === action.payload.id
      );

      if (index !== -1) {
        state.payments[index] = action.payload;
      }
    },

    deletePayment: (state, action) => {
      state.payments = state.payments.filter(
        payment => payment.id !== action.payload
      );
    }
  }
});

export const {
  addPayment,
  updatePayment,
  deletePayment
} = paymentSlice.actions;

export default paymentSlice.reducer;
