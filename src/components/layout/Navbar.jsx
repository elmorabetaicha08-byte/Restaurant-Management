import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiUser,
  FiLogOut,
  FiShoppingBag,
  FiCalendar
} from "react-icons/fi";
import { logout } from "../../redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.orders);
  const reservations = useSelector((state) => state.reservations.reservations);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const userName = user?.name || user?.username || "Administrator";
  const firstLetter = userName.charAt(0).toUpperCase();

  const isClient = user?.role === "client";

  const myOrders = isClient
    ? orders.filter(order => order.customerEmail === user?.email)
    : orders;

  const myReservations = isClient
    ? reservations.filter(
        reservation => reservation.customerEmail === user?.email
      )
    : reservations;

  const notifications = [
    ...myOrders
      .filter(order =>
        ["Pending", "Preparing"].includes(order.status)
      )
      .map(order => ({
        id: `order-${order.id}`,
        type: "order",
        title: "Order " + (order.number || ""),
        message: `${order.customer} · ${order.status}`,
        icon: "order",
        path: "/orders"
      })),

    ...myReservations
      .filter(reservation => reservation.status === "Pending")
      .map(reservation => ({
        id: `reservation-${reservation.id}`,
        type: "reservation",
        title: "New Reservation",
        message: `${reservation.customer} · ${reservation.date} · ${reservation.time}`,
        icon: "reservation",
        path: "/reservations"
      }))
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const openNotification = (notification) => {
    navigate(notification.path);
    setShowNotifications(false);
  };

  return (
    <>
      <style>{`
        .tap-navbar {
          min-height: 82px;
          background: #fffdf9;
          border-bottom: 1px solid #ebe6dc;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 38px;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .tap-nav-heading small {
          color: #a18f75;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .tap-nav-heading h3 {
          margin: 5px 0 0;
          font-family: Georgia, serif;
          font-size: 20px;
          color: #263d32;
          font-weight: 500;
        }

        .tap-nav-right {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .tap-icon-button {
          position: relative;
          border: none;
          background: transparent;
          color: #657269;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 7px;
        }

        .tap-icon-button:hover {
          color: #c18a4b;
        }

        .tap-user {
          display: flex;
          align-items: center;
          gap: 11px;
          position: relative;
          cursor: pointer;
        }

        .tap-avatar {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          background: #e9ddc8;
          color: #173f35;
          display: grid;
          place-items: center;
          font-weight: 700;
        }

        .tap-user strong {
          display: block;
          font-size: 12px;
          color: #293a31;
        }

        .tap-user small {
          display: block;
          color: #9a968d;
          font-size: 10px;
          margin-top: 3px;
          text-transform: capitalize;
        }

        .tap-popup {
          position: absolute;
          top: 55px;
          right: 0;
          width: 290px;
          background: #fffdf9;
          border: 1px solid #ebe6dc;
          border-radius: 12px;
          box-shadow: 0 12px 35px #102e2620;
          padding: 17px;
          z-index: 200;
        }

        .tap-popup h4 {
          margin: 0 0 14px;
          color: #173f35;
          font: 19px Georgia, serif;
        }

        .tap-menu-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 12px 5px;
          background: transparent;
          border: none;
          color: #405348;
          font-size: 13px;
          text-align: left;
          cursor: pointer;
        }

        .tap-menu-item:hover {
          color: #c18a4b;
          background: #f8f4ec;
        }

        .tap-popup-divider {
          height: 1px;
          background: #eee8df;
          margin: 8px 0;
        }

        .tap-notification-count {
          position: absolute;
          top: 0;
          right: 0;
          min-width: 16px;
          height: 16px;
          padding: 0 3px;
          background: #c6601f;
          color: white;
          border-radius: 20px;
          font-size: 9px;
          display: grid;
          place-items: center;
          font-weight: bold;
        }

        .tap-notification-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 5px;
          border-bottom: 1px solid #eee8df;
          cursor: pointer;
        }

        .tap-notification-item:last-child {
          border-bottom: none;
        }

        .tap-notification-item:hover {
          background: #f8f4ec;
        }

        .tap-notification-icon {
          width: 35px;
          height: 35px;
          min-width: 35px;
          border-radius: 9px;
          background: #eaf1ed;
          color: #173f35;
          display: grid;
          place-items: center;
        }

        .tap-notification-item strong {
          display: block;
          color: #263d32;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .tap-notification-item small {
          color: #858b84;
          font-size: 11px;
          line-height: 1.5;
        }

        .tap-empty-notifications {
          text-align: center;
          padding: 20px 5px;
          color: #858b84;
          font-size: 12px;
        }

        @media(max-width: 600px) {
          .tap-navbar {
            padding: 0 16px;
            min-height: 70px;
          }

          .tap-nav-heading h3 {
            font-size: 16px;
          }

          .tap-user div:last-child {
            display: none;
          }

          .tap-nav-right {
            gap: 10px;
          }

          .tap-popup {
            width: 270px;
            right: -5px;
          }
        }
      `}</style>

      <header className="tap-navbar">
        <div className="tap-nav-heading">
          <small>WELCOME TO TAPRESTO</small>
          <h3>Restaurant Management</h3>
        </div>

        <div className="tap-nav-right">

          <div style={{ position: "relative" }}>
            <button
              className="tap-icon-button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              title="Notifications"
            >
              <FiBell />
              {notifications.length > 0 && (
                <span className="tap-notification-count">
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="tap-popup">
                <h4>Notifications ({notifications.length})</h4>

                {notifications.length === 0 ? (
                  <div className="tap-empty-notifications">
                    <FiBell size={25} />
                    <p>You have no new notifications.</p>
                  </div>
                ) : (
                  notifications.map(notification => (
                    <div
                      key={notification.id}
                      className="tap-notification-item"
                      onClick={() => openNotification(notification)}
                    >
                      <div className="tap-notification-icon">
                        {notification.icon === "order" ? (
                          <FiShoppingBag />
                        ) : (
                          <FiCalendar />
                        )}
                      </div>

                      <div>
                        <strong>{notification.title}</strong>
                        <small>{notification.message}</small>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div style={{ position: "relative" }}>
            <button
              className="tap-user"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer"
              }}
            >
              <div className="tap-avatar">{firstLetter}</div>

              <div>
                <strong>{userName}</strong>
                <small>{user?.role || "Administrator"}</small>
              </div>
            </button>

            {showUserMenu && (
              <div className="tap-popup">
                <h4>My Account</h4>

                <button
                  className="tap-menu-item"
                  onClick={() => {
                    navigate("/profile");
                    setShowUserMenu(false);
                  }}
                >
                  <FiUser /> My Profile
                </button>

                <div className="tap-popup-divider"></div>

                <button
                  className="tap-menu-item"
                  onClick={handleLogout}
                  style={{ color: "#bd4b3b" }}
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </header>
    </>
  );
}
