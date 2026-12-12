
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employees: [
    {
      id: 1,
      name: "Omar Hassan",
      position: "Manager",
      phone: "+212 6 11 22 33 44",
      email: "omar@tapresto.com",
      salary: 8500
    },
    {
      id: 2,
      name: "Sara Karim",
      position: "Waitress",
      phone: "+212 6 22 33 44 55",
      email: "sara@tapresto.com",
      salary: 4500
    },
    {
      id: 3,
      name: "Youssef Amrani",
      position: "Chef",
      phone: "+212 6 33 44 55 66",
      email: "youssef@tapresto.com",
      salary: 6500
    }
  ]
};

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.employees.push({
        id: Date.now(),
        ...action.payload
      });
    },

    updateEmployee: (state, action) => {
      const index = state.employees.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.employees[index] = action.payload;
      }
    },

    deleteEmployee: (state, action) => {
      state.employees = state.employees.filter(
        (item) => item.id !== action.payload
      );
    },

    setEmployees: (state, action) => {
      state.employees = action.payload;
    }
  }
});

export const {
  addEmployee,
  updateEmployee,
  deleteEmployee,
  setEmployees
} = employeeSlice.actions;

export default employeeSlice.reducer;
