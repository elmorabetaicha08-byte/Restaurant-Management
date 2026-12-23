
import { createSlice } from "@reduxjs/toolkit";

const testUsers = [
  {
    id: 1,
    name: "client",
    email: "client@tapresto.com",
    password: "Client123",
    role: "client"
  },
  {
    id: 2,
    name: "manager",
    email: "manager@tapresto.com",
    password: "Manager123",
    role: "manager"
  },
  {
    id: 4,
    name: "employee",
    email: "employee@tapresto.com",
    password: "Employee123",
    role: "employee"
  }
];

const initialState = {
  isAuthenticated: false,
  user: null,
  users: testUsers,
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    register: (state, action) => {
      const exists = state.users.find(
        user => user.email === action.payload.email
      );

      if (exists) {
        state.error = "Email already exists";
        return;
      }

      state.users.push({
        ...action.payload,
        id: state.users.length + 1,
        role: "client"
      });

      state.error = null;
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        u => u.email === email && u.password === password
      );

      if (user) {
        state.user = {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          role: user.role
        };

        state.isAuthenticated = true;
        state.error = null;
      } else {
        state.error = "Email or password is incorrect";
      }
    },

    logout: state => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    updateProfile: (state, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload
        };

        const index = state.users.findIndex(
          user => user.id === state.user.id
        );

        if (index !== -1) {
          state.users[index] = {
            ...state.users[index],
            ...action.payload
          };
        }
      }
    },

    clearError: state => {
      state.error = null;
    }
  }
});

export const {
  register,
  login,
  logout,
  updateProfile,
  clearError
} = authSlice.actions;

export default authSlice.reducer;