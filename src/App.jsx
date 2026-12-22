import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import "./assets/styles/App.css";
import AppLayout from "./components/AppLayout";
import ClientDashboard from "./pages/ClientDashboard";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Logout from "./pages/auth/Logout";
import ForgotPassword from "./pages/auth/ForgotPassword";

import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Dishes from "./pages/Dishes";
import Reservations from "./pages/Reservations";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Employees from "./pages/Employees";
import Inventory from "./pages/Inventory";
import Tables from "./pages/Tables";
import Payments from "./pages/Payments";
import Profile from "./pages/Profile";
function ProtectedRoute() {
  const auth = useSelector(state => state.auth);
  const isAuthenticated = auth.isAuthenticated ?? Boolean(auth.user);

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const auth = useSelector(state => state.auth);
  const isAuthenticated = auth.isAuthenticated ?? Boolean(auth.user);

  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

function RoleRoute({ allowedRoles, children }) {
  const user = useSelector(state => state.auth.user);

  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function HomeRedirect() {
  const user = useSelector(state => state.auth.user);

  if (!user) return <Navigate to="/login" replace />;

  if (user.role === "client") {
    return <ClientDashboard />;
  }

  return <Dashboard />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<HomeRedirect />} />

            <Route path="/about" element={<RoleRoute allowedRoles={["client", "manager", "patron", "employee"]}><About /></RoleRoute>} />

            <Route path="/dishes" element={<RoleRoute allowedRoles={["client", "manager", "patron", "employee"]}><Dishes /></RoleRoute>} />

            <Route path="/reservations" element={<RoleRoute allowedRoles={["client", "manager", "patron", "employee"]}><Reservations /></RoleRoute>} />

            <Route path="/orders" element={<RoleRoute allowedRoles={["manager", "patron", "employee"]}><Orders /></RoleRoute>} />

            <Route path="/customers" element={<RoleRoute allowedRoles={["manager", "patron"]}><Customers /></RoleRoute>} />

            <Route path="/employees" element={<RoleRoute allowedRoles={["patron"]}><Employees /></RoleRoute>} />

            <Route path="/inventory" element={<RoleRoute allowedRoles={["manager", "patron", "employee"]}><Inventory /></RoleRoute>} />

            <Route path="/tables" element={<RoleRoute allowedRoles={["manager", "patron", "employee"]}><Tables /></RoleRoute>} />

            <Route path="/payments" element={<RoleRoute allowedRoles={["client", "manager", "patron"]}><Payments /></RoleRoute>} />

            <Route path="/profile" element={<RoleRoute allowedRoles={["client", "manager", "patron", "employee"]}><Profile /></RoleRoute>} />

            <Route path="/logout" element={<Logout />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
