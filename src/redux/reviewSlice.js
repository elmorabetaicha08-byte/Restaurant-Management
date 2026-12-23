
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reviews: [
    {
      id: 1,
      customer: "Sara Benali",
      customerEmail: "sara@example.com",
      rating: 5,
      comment: "Excellent food and wonderful service!",
      date: "2026-12-15"
    },
    {
      id: 2,
      customer: "Amine El Fassi",
      customerEmail: "client@tapresto.com",
      rating: 4,
      comment: "Beautiful restaurant and delicious dishes.",
      date: "2026-12-16"
    }
  ]
};

const reviewSlice = createSlice({
  name: "reviews",
  initialState,

  reducers: {
    addReview: (state, action) => {
      state.reviews.push({
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        ...action.payload
      });
    },

    updateReview: (state, action) => {
      const index = state.reviews.findIndex(
        (review) => review.id === action.payload.id
      );

      if (index !== -1) {
        state.reviews[index] = action.payload;
      }
    },

    deleteReview: (state, action) => {
      state.reviews = state.reviews.filter(
        (review) => review.id !== action.payload
      );
    },

    setReviews: (state, action) => {
      state.reviews = action.payload;
    }
  }
});

export const {
  addReview,
  updateReview,
  deleteReview,
  setReviews
} = reviewSlice.actions;

export default reviewSlice.reducer;
