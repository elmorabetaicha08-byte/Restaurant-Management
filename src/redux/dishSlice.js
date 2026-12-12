
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dishes: [
    {
      id: 1,
      name: "Grilled Salmon",
      image: "/images/dishes/salmon.jpg",
      price: 145,
      category: "Main Course",
      description: "Fresh salmon with seasonal vegetables.",
      available: true
    },
    {
      id: 2,
      name: "Caesar Salad",
      image: "/images/dishes/salad.jpg",
      price: 75,
      category: "Starter",
      description: "Fresh lettuce, parmesan and Caesar sauce.",
      available: true
    },
    {
      id: 3,
      name: "Chocolate Fondant",
      image: "/images/dishes/fondant.jpg",
      price: 65,
      category: "Dessert",
      description: "Warm chocolate cake with a melting center.",
      available: false
    }
  ]
};

const dishSlice = createSlice({
  name: "dishes",
  initialState,
  reducers: {
    addDish: (state, action) => {
      state.dishes.push({
        id: Date.now(),
        ...action.payload
      });
    },

    updateDish: (state, action) => {
      const index = state.dishes.findIndex(
        (dish) => dish.id === action.payload.id
      );

      if (index !== -1) {
        state.dishes[index] = action.payload;
      }
    },

    deleteDish: (state, action) => {
      state.dishes = state.dishes.filter(
        (dish) => dish.id !== action.payload
      );
    },

    setDishes: (state, action) => {
      state.dishes = action.payload;
    }
  }
});

export const { addDish, updateDish, deleteDish, setDishes } = dishSlice.actions;
export default dishSlice.reducer;
