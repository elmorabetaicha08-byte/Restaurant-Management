
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reservations: [
    {
      id: 1,
      customer: "Amine El Fassi",
      customerEmail: "client@tapresto.com",
      date: "2026-12-15",
      time: "19:00",
      guests: 2,
      table: "T1",
      status: "Confirmed"
    },
    {
      id: 2,
      customer: "Sara Benali",
      customerEmail: "sara@example.com",
      date: "2026-12-16",
      time: "20:00",
      guests: 4,
      table: "T2",
      status: "Pending"
    },
    {
      id: 3,
      customer: "Youssef Alaoui",
      customerEmail: "youssef@example.com",
      date: "2026-12-17",
      time: "18:30",
      guests: 3,
      table: "T3",
      status: "Confirmed"
    }
  ]
};

const reservationSlice = createSlice({
  name: "reservations",
  initialState,
  reducers: {
    addReservation: (state, action) => {
      state.reservations.push(action.payload);
    },

    updateReservation: (state, action) => {
      const index = state.reservations.findIndex(
        reservation => reservation.id === action.payload.id
      );

      if (index !== -1) {
        state.reservations[index] = action.payload;
      }
    },

    deleteReservation: (state, action) => {
      state.reservations = state.reservations.filter(
        reservation => reservation.id !== action.payload
      );
    }
  }
});

export const {
  addReservation,
  updateReservation,
  deleteReservation
} = reservationSlice.actions;

export default reservationSlice.reducer;
