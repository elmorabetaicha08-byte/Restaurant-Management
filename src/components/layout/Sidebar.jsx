
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiHome, FiGrid, FiCoffee, FiCalendar, FiShoppingBag, FiUsers,
  FiUserCheck, FiPackage, FiMonitor, FiCreditCard,
  FiInfo, FiLogOut, FiUser, FiShoppingCart,
  FiClipboard, FiMessageSquare, FiPhone
} from "react-icons/fi";

import { PERMISSIONS, ROLE_LABELS } from "../../utils/roles";

const allLinks = [
  { to: "/home", label: "Home", icon: <FiHome />, permission: "home" },
  { to: "/dashboard", label: "Dashboard", icon: <FiGrid />, permission: "dashboard" },
  { to: "/about", label: "About TapResto", icon: <FiInfo />, permission: "about" },

  { to: "/dishes", label: "Menu & Dishes", icon: <FiCoffee />, permission: "dishes" },
  { to: "/menu", label: "Menu", icon: <FiCoffee />, permission: "menu" },
  { to: "/cart", label: "My Cart", icon: <FiShoppingCart />, permission: "cart" },

  { to: "/reservations", label: "Reservations", icon: <FiCalendar />, permission: "reservations" },
  { to: "/orders", label: "Orders", icon: <FiShoppingBag />, permission: "orders" },

  { to: "/customers", label: "Customers", icon: <FiUsers />, permission: "customers" },
  { to: "/employees", label: "Employees", icon: <FiUserCheck />, permission: "employees" },
  { to: "/inventory", label: "Inventory", icon: <FiPackage />, permission: "inventory" },
  { to: "/tables", label: "Restaurant Tables", icon: <FiMonitor />, permission: "tables" },

  { to: "/payments", label: "Payments", icon: <FiCreditCard />, permission: "payments" },
  { to: "/reviews", label: "Reviews", icon: <FiMessageSquare />, permission: "reviews" },
  { to: "/contact", label: "Contact", icon: <FiPhone />, permission: "contact" },

  { to: "/employee-dashboard", label: "My Dashboard", icon: <FiGrid />, permission: "employeeDashboard" },
  { to: "/tasks", label: "My Tasks", icon: <FiClipboard />, permission: "tasks" },

  { to: "/profile", label: "My Profile", icon: <FiUser />, permission: "profile" }
];

export default function Sidebar() {
  const user = useSelector(state => state.auth.user);
  const role = user?.role || "client";

  const links = allLinks
    .filter(link => PERMISSIONS[link.permission]?.includes(role))
    .map(link => {
      if (role === "client" && link.permission === "reservations") {
        return { ...link, label: "My Reservations" };
      }

      if (role === "client" && link.permission === "orders") {
        return { ...link, label: "My Orders" };
      }

      if (role === "client" && link.permission === "payments") {
        return { ...link, label: "My Payments" };
      }

      return link;
    });

  return (
    <>
      <style>{`
        .tap-sidebar {
          width: 260px;
          background: #173f35;
          color: #fff;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          padding: 30px 19px;
          display: flex;
          flex-direction: column;
          z-index: 20;
          box-sizing: border-box;
        }

        .tap-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 9px 35px;
        }

        .tap-brand img {
          width: 43px;
          height: 43px;
          object-fit: cover;
          border-radius: 13px;
        }

        .tap-brand h2 {
          font-family: Georgia, serif;
          font-size: 25px;
          margin: 0;
          letter-spacing: .3px;
          color: #FFFFFF;
        }

        .tap-brand span {
          display: block;
          color: #EADCC8;
          font-size: 10px;
          letter-spacing: 2px;
          margin-top: 4px;
        }

        .tap-menu-title {
          color: #9fb5aa;
          font-size: 10px;
          letter-spacing: 2px;
          padding: 0 12px;
          margin: 4px 0 13px;
        }

        .tap-nav {
          display: flex;
          flex-direction: column;
          gap: 5px;
          overflow-y: auto;
        }

        .tap-nav a {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 12px 13px;
          border-radius: 9px;
          color: #d7e1dc;
          text-decoration: none;
          font-size: 13px;
          transition: .2s;
          flex-shrink: 0;
        }

        .tap-nav a svg {
          font-size: 17px;
        }

        .tap-nav a:hover {
          background: #285548;
          color: white;
        }

        .tap-nav a.active {
          background: #f1e8d9;
          color: #173f35;
          font-weight: 700;
        }

        .tap-sidebar-bottom {
          margin-top: auto;
          border-top: 1px solid #426457;
          padding-top: 18px;
        }

        .tap-sidebar-bottom a {
          color: #e4d5bb;
          display: flex;
          gap: 12px;
          align-items: center;
          text-decoration: none;
          padding: 12px;
          font-size: 13px;
        }

        @media(max-width: 900px) {
          .tap-sidebar {
            width: 70px;
            padding: 22px 9px;
          }

          .tap-brand {
            justify-content: center;
            padding: 0 0 30px;
          }

          .tap-brand div,
          .tap-menu-title,
          .tap-nav a span,
          .tap-sidebar-bottom a span {
            display: none;
          }

          .tap-nav a,
          .tap-sidebar-bottom a {
            justify-content: center;
            padding: 14px 8px;
          }

          .tap-brand img {
            width: 42px;
          }
        }
      `}</style>

      <aside className="tap-sidebar">
        <div className="tap-brand">
          <img src="/images/logo.png" alt="TapResto logo" />
          <div>
            <h2>TapResto</h2>
            <span>{ROLE_LABELS[role] || role.toUpperCase()} SPACE</span>
          </div>
        </div>

        <p className="tap-menu-title">MAIN MENU</p>

        <nav className="tap-nav">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/home" || link.to === "/dashboard"}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="tap-sidebar-bottom">
          <NavLink to="/logout">
            <FiLogOut />
            <span>Sign out</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
