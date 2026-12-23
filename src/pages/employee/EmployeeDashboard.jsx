import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiCalendar,
  FiArrowUpRight,
  FiClipboard,
  FiUser,
  FiCoffee
} from "react-icons/fi";

export default function EmployeeDashboard() {
  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.orders);
  const reservations = useSelector((state) => state.reservations.reservations);

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const pendingReservations = reservations.filter(
    (reservation) => reservation.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Orders to prepare",
      value: preparingOrders,
      icon: <FiCoffee />,
      color: "#2E6F73",
      background: "#E6F1EF"
    },
    {
      title: "Pending orders",
      value: pendingOrders,
      icon: <FiShoppingBag />,
      color: "#C6601F",
      background: "#F9EEE5"
    },
    {
      title: "Pending reservations",
      value: pendingReservations,
      icon: <FiCalendar />,
      color: "#647B55",
      background: "#EDF2E9"
    }
  ];

  const quickLinks = [
    {
      title: "Manage Orders",
      description: "View orders and update their preparation status.",
      icon: <FiShoppingBag />,
      path: "/orders",
      label: "View orders"
    },
    {
      title: "Reservations",
      description: "Check customer reservations and their details.",
      icon: <FiCalendar />,
      path: "/reservations",
      label: "View reservations"
    },
    {
      title: "My Tasks",
      description: "Organize and follow your daily activities.",
      icon: <FiClipboard />,
      path: "/tasks",
      label: "View tasks"
    },
    {
      title: "My Profile",
      description: "View and update your personal information.",
      icon: <FiUser />,
      path: "/profile",
      label: "View profile"
    }
  ];

  return (
    <>
      <style>{`
        .emp-dashboard {
          color: #263d32;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .emp-header {
          background: linear-gradient(115deg, #102e26, #1e5545);
          border-radius: 22px;
          padding: 38px;
          min-height: 210px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          position: relative;
          overflow: hidden;
          margin-bottom: 32px;
        }

        .emp-header::after {
          content: "";
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: 40px;
          top: -120px;
          box-shadow: 0 0 0 35px rgba(255,255,255,.035),
                      0 0 0 70px rgba(255,255,255,.025);
        }

        .emp-header-content {
          position: relative;
          z-index: 1;
        }

        .emp-eyebrow {
          color: #d5b990;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .emp-header h1 {
          color: white;
          font-family: Georgia, serif;
          font-size: 34px;
          margin: 0 0 12px;
        }

        .emp-header p {
          color: #d6e4dc;
          font-size: 14px;
          margin: 0;
          line-height: 1.7;
        }

        .emp-header-icon {
          width: 100px;
          height: 100px;
          border-radius: 25px;
          background: rgba(255,255,255,.1);
          color: #eadcc8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          position: relative;
          z-index: 1;
        }

        .emp-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .emp-section-heading h2 {
          color: #173f35;
          font-family: Georgia, serif;
          font-size: 23px;
          margin: 0;
        }

        .emp-section-heading span {
          color: #89958d;
          font-size: 12px;
        }

        .emp-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 36px;
        }

        .emp-stat {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 18px;
          padding: 23px;
          display: flex;
          align-items: center;
          gap: 17px;
          transition: .25s;
        }

        .emp-stat:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(23,63,53,.07);
        }

        .emp-stat-icon {
          width: 52px;
          height: 52px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          flex-shrink: 0;
        }

        .emp-stat span {
          color: #89958d;
          font-size: 12px;
          display: block;
          margin-bottom: 7px;
        }

        .emp-stat h3 {
          color: #173f35;
          font-size: 28px;
          margin: 0;
        }

        .emp-quick-section {
          margin-top: 10px;
        }

        .emp-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .emp-link {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 18px;
          padding: 25px;
          text-decoration: none;
          color: #263d32;
          transition: .25s;
          position: relative;
        }

        .emp-link:hover {
          transform: translateY(-5px);
          border-color: #2e6f73;
          box-shadow: 0 12px 25px rgba(23,63,53,.07);
        }

        .emp-link-icon {
          width: 47px;
          height: 47px;
          border-radius: 14px;
          background: #edf3ef;
          color: #173f35;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          margin-bottom: 19px;
        }

        .emp-link h3 {
          color: #173f35;
          font-family: Georgia, serif;
          font-size: 19px;
          margin: 0 0 9px;
        }

        .emp-link p {
          color: #89958d;
          font-size: 13px;
          line-height: 1.7;
          margin: 0 0 20px;
        }

        .emp-link-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #2e6f73;
          font-size: 12px;
          font-weight: 700;
        }

        .emp-link-footer svg {
          font-size: 18px;
        }

        @media(max-width: 900px) {
          .emp-stats {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 600px) {
          .emp-header {
            padding: 25px;
          }

          .emp-header h1 {
            font-size: 25px;
          }

          .emp-header-icon {
            display: none;
          }

          .emp-links {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="emp-dashboard">

        <section className="emp-header">
          <div className="emp-header-content">
            <div className="emp-eyebrow">Employee Workspace</div>

            <h1>
              Welcome back, {user?.name || "Employee"}!
            </h1>

            <p>
              Stay organized, manage your daily activities
              <br />
              and keep the restaurant running smoothly.
            </p>
          </div>

          <div className="emp-header-icon">
            <FiCoffee />
          </div>
        </section>

        <div className="emp-section-heading">
          <h2>Daily Overview</h2>
          <span>Your activity at a glance</span>
        </div>

        <div className="emp-stats">
          {stats.map((stat, index) => (
            <div className="emp-stat" key={index}>
              <div
                className="emp-stat-icon"
                style={{
                  color: stat.color,
                  background: stat.background
                }}
              >
                {stat.icon}
              </div>

              <div>
                <span>{stat.title}</span>
                <h3>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <section className="emp-quick-section">
          <div className="emp-section-heading">
            <h2>Quick Access</h2>
            <span>Manage your workspace</span>
          </div>

          <div className="emp-links">
            {quickLinks.map((link, index) => (
              <Link
                to={link.path}
                className="emp-link"
                key={index}
              >
                <div className="emp-link-icon">
                  {link.icon}
                </div>

                <h3>{link.title}</h3>
                <p>{link.description}</p>

                <div className="emp-link-footer">
                  <span>{link.label}</span>
                  <FiArrowUpRight />
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
