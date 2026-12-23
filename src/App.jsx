
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Logout from "./pages/auth/Logout";
import Dashboard from "./pages/admin/Dashboard";
import Dishes from "./pages/admin/Dishes";
import Reservations from "./pages/admin/Reservations";
import Orders from "./pages/admin/Orders";
import Customers from "./pages/admin/Customers";
import Employees from "./pages/admin/Employees";
import Inventory from "./pages/admin/Inventory";
import Tables from "./pages/admin/Tables";
import AdminPayments from "./pages/admin/Payments";
import Home from "./pages/client/Home";
import About from "./pages/client/About";
import Menu from "./pages/client/Menu";
import Cart from "./pages/client/Cart";
import Checkout from "./pages/client/Checkout";
import Contact from "./pages/client/Contact";
import Info from "./pages/client/Info";
import MyOrders from "./pages/client/MyOrders";
import MyReservations from "./pages/client/MyReservations";
import OrderConfirmation from "./pages/client/OrderConfirmation";
import ReservationConfirmation from "./pages/client/ReservationConfirmation";
import ClientPayments from "./pages/client/Payments";
import Profile from "./pages/client/Profile";
import Reviews from "./pages/client/Reviews";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeOrders from "./pages/employee/Orders";
import EmployeeReservations from "./pages/employee/Reservations";
import MyTasks from "./pages/employee/MyTasks";
import EmployeeProfile from "./pages/employee/Profile";

function GuestRoute() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  return isAuthenticated || user ? <Navigate to="/" replace /> : <Outlet />;
}

function RoleRoute({ roles, children }) {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  return roles.includes(user.role) ? children : <Navigate to="/" replace />;
}

function HomeRedirect() {
  const user = useSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "manager") return <Navigate to="/dashboard" replace />;
  if (user.role === "client") return <Navigate to="/home" replace />;
  if (user.role === "employee") return <Navigate to="/employee-dashboard" replace />;
  return <Navigate to="/login" replace />;
}

function ReservationsPage() {
  const user = useSelector((state) => state.auth.user);
  if (user?.role === "manager") return <Reservations />;
  if (user?.role === "client") return <MyReservations />;
  if (user?.role === "employee") return <EmployeeReservations />;
  return <Navigate to="/login" replace />;
}

function OrdersPage() {
  const user = useSelector((state) => state.auth.user);
  if (user?.role === "manager") return <Orders />;
  if (user?.role === "client") return <MyOrders />;
  if (user?.role === "employee") return <EmployeeOrders />;
  return <Navigate to="/login" replace />;
}

function PaymentsPage() {
  const user = useSelector((state) => state.auth.user);
  if (user?.role === "manager") return <AdminPayments />;
  if (user?.role === "client") return <ClientPayments />;
  return <Navigate to="/" replace />;
}

function ProfilePage() {
  const user = useSelector((state) => state.auth.user);
  if (user?.role === "employee") return <EmployeeProfile />;
  return <Profile />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<HomeRedirect />} />
            <Route path="logout" element={<Logout />} />
            <Route path="about" element={<About />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="dashboard" element={<RoleRoute roles={["manager"]}><Dashboard /></RoleRoute>} />
            <Route path="home" element={<RoleRoute roles={["client"]}><Home /></RoleRoute>} />
            <Route path="menu" element={<RoleRoute roles={["client"]}><Menu /></RoleRoute>} />
            <Route path="dishes" element={<RoleRoute roles={["manager"]}><Dishes /></RoleRoute>} />
            <Route path="customers" element={<RoleRoute roles={["manager"]}><Customers /></RoleRoute>} />
            <Route path="employees" element={<RoleRoute roles={["manager"]}><Employees /></RoleRoute>} />
            <Route path="inventory" element={<RoleRoute roles={["manager"]}><Inventory /></RoleRoute>} />
            <Route path="tables" element={<RoleRoute roles={["manager"]}><Tables /></RoleRoute>} />
            <Route path="cart" element={<RoleRoute roles={["client"]}><Cart /></RoleRoute>} />
            <Route path="checkout" element={<RoleRoute roles={["client"]}><Checkout /></RoleRoute>} />
            <Route path="contact" element={<RoleRoute roles={["client"]}><Contact /></RoleRoute>} />
            <Route path="info" element={<RoleRoute roles={["client"]}><Info /></RoleRoute>} />
            <Route path="order-confirmation" element={<RoleRoute roles={["client"]}><OrderConfirmation /></RoleRoute>} />
            <Route path="reservation-confirmation" element={<RoleRoute roles={["client"]}><ReservationConfirmation /></RoleRoute>} />
            <Route path="reviews" element={<RoleRoute roles={["client"]}><Reviews /></RoleRoute>} />
            <Route path="reservations" element={<ReservationsPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="employee-dashboard" element={<RoleRoute roles={["employee"]}><EmployeeDashboard /></RoleRoute>} />
            <Route path="tasks" element={<RoleRoute roles={["employee"]}><MyTasks /></RoleRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}