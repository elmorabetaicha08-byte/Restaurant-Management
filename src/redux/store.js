
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import dishReducer from "./dishSlice";
import reservationReducer from "./reservationSlice";
import orderReducer from "./orderSlice";
import customerReducer from "./customerSlice";
import employeeReducer from "./employeeSlice";
import inventoryReducer from "./inventorySlice";
import tableReducer from "./tableSlice";
import paymentReducer from "./paymentSlice";
import loggerMiddleware from "./loggerMiddleware";
import cartReducer from "./cartSlice";
import reviewReducer from "./reviewSlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    dishes: dishReducer,
    reservations: reservationReducer,
    orders: orderReducer,
    customers: customerReducer,
    employees: employeeReducer,
    inventory: inventoryReducer,
    tables: tableReducer,
    payments: paymentReducer,
    cart: cartReducer,
    reviews: reviewReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

export default store;
