
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dishes: [
    {
      id: 1,
      name: "Grilled Salmon",
      image: "/images/dishes/Grilled Salmon.jpeg",
      price: 145,
      category: "Main Course",
      description: "Fresh salmon with seasonal vegetables.",
      available: true
    },
    {
      id: 2,
      name: "Caesar Salad",
      image: "/images/dishes/Caesar Salad.jpeg",
      price: 75,
      category: "Starter",
      description: "Fresh lettuce, parmesan and Caesar sauce.",
      available: true
    },
    {
      id: 3,
      name: "Chocolate Fondant",
      image: "/images/dishes/Chocolate Fondant.jpeg",
      price: 65,
      category: "Dessert",
      description: "Warm chocolate cake with a melting center.",
      available: false
    },
    {
      id: 4,
      name: "Classic Burger",
      image: "/images/dishes/burger.jpeg",
      price: 90,
      category: "Main Course",
      description: "Delicious burger with fresh ingredients.",
      available: true
    },
    {
      id: 5,
      name: "Fresh Drink",
      image: "/images/dishes/drink.jpeg",
      price: 30,
      category: "Drinks",
      description: "Refreshing fresh drink.",
      available: true
    }
  ]
};

const dishSlice = createSlice({
  name: "dish",
  initialState,
  reducers: {
    addDish: (state, action) => {
      const newId =
        Math.max(...state.dishes.map((dish) => dish.id), 0) + 1;

      state.dishes.push({
        ...action.payload,
        id: newId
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