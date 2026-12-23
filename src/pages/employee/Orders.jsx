
import { useDispatch, useSelector } from "react-redux";
import { updateOrder } from "../../redux/orderSlice";
import { useState } from "react";
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiSearch,
  FiCalendar,
  FiUser,
  FiPackage
} from "react-icons/fi";

export default function Orders() {
  const dispatch = useDispatch();

  const orders = useSelector((state) => state.orders.orders);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.number?.toLowerCase().includes(search.toLowerCase()) ||
      order.customer?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const changeStatus = (order, status) => {
    dispatch(updateOrder({ ...order, status }));
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "pending";
      case "Preparing":
        return "preparing";
      case "Completed":
        return "completed";
      case "Cancelled":
        return "cancelled";
      default:
        return "";
    }
  };

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: <FiShoppingBag />,
      color: "#2E6F73",
      background: "#E6F1EF"
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: <FiClock />,
      color: "#C6601F",
      background: "#F9EEE5"
    },
    {
      title: "Preparing",
      value: preparingOrders,
      icon: <FiPackage />,
      color: "#647B55",
      background: "#EDF2E9"
    },
    {
      title: "Completed",
      value: completedOrders,
      icon: <FiCheckCircle />,
      color: "#34734B",
      background: "#E8F3EB"
    }
  ];

  return (
    <>
      <style>{`
        .employee-orders {
          color: #263d32;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .employee-orders-hero {
          background: linear-gradient(115deg, #102e26, #1e5545);
          padding: 35px;
          border-radius: 22px;
          color: white;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .employee-orders-hero::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          right: 40px;
          top: -110px;
          box-shadow: 0 0 0 35px rgba(255,255,255,.035),
                      0 0 0 70px rgba(255,255,255,.025);
        }

        .employee-orders-hero-content {
          position: relative;
          z-index: 1;
        }

        .employee-orders-eyebrow {
          color: #d5b990;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .employee-orders-hero h1 {
          color: #ffffff;
          font-family: Georgia, serif;
          font-size: 33px;
          margin: 0 0 10px;
        }

        .employee-orders-hero p {
          color: #d6e4dc;
          font-size: 14px;
          margin: 0;
        }

        .employee-orders-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }

        .employee-orders-stat {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 17px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 13px;
          transition: .2s;
        }

        .employee-orders-stat:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 22px rgba(23,63,53,.06);
        }

        .employee-orders-stat-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
          flex-shrink: 0;
        }

        .employee-orders-stat span {
          color: #89958d;
          font-size: 11px;
        }

        .employee-orders-stat h2 {
          color: #173f35;
          font-size: 25px;
          margin: 5px 0 0;
        }

        .employee-orders-section-title {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #173f35;
          margin: 0 0 17px;
        }

        .employee-order-tools {
          display: flex;
          gap: 12px;
          margin-bottom: 22px;
          background: white;
          border: 1px solid #eae7df;
          padding: 15px;
          border-radius: 16px;
        }

        .employee-order-search {
          flex: 1;
          min-width: 0;
          position: relative;
        }

        .employee-order-search svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #89958d;
          font-size: 17px;
        }

        .employee-order-search input,
        .employee-order-tools select {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid #e2e1d9;
          border-radius: 10px;
          outline: none;
          background: white;
          color: #263d32;
          font-size: 13px;
          box-sizing: border-box;
        }

        .employee-order-search input {
          padding-left: 42px;
        }

        .employee-order-search input:focus,
        .employee-order-tools select:focus {
          border-color: #2e6f73;
        }

        .employee-order-tools select {
          width: 190px;
          cursor: pointer;
        }

        .employee-order-card {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 17px;
          padding: 23px;
          margin-bottom: 15px;
          transition: .2s;
        }

        .employee-order-card:hover {
          border-color: #b8ccc0;
          box-shadow: 0 8px 20px rgba(23,63,53,.05);
        }

        .employee-order-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .employee-order-number {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .employee-order-number-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #edf3ef;
          color: #173f35;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .employee-order-number h3 {
          color: #173f35;
          margin: 0;
          font-size: 16px;
        }

        .employee-order-number span {
          color: #89958d;
          font-size: 11px;
          display: block;
          margin-top: 4px;
        }

        .employee-order-total {
          color: #173f35;
          font-size: 19px;
          font-weight: 700;
        }

        .employee-order-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          padding: 17px 0;
          border-top: 1px solid #f0eee8;
          border-bottom: 1px solid #f0eee8;
        }

        .employee-order-detail {
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }

        .employee-order-detail svg {
          color: #2e6f73;
          font-size: 17px;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .employee-order-detail span {
          color: #89958d;
          font-size: 10px;
          display: block;
          margin-bottom: 5px;
        }

        .employee-order-detail strong {
          color: #263d32;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .employee-order-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding-top: 17px;
        }

        .employee-order-status {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .employee-order-status label {
          color: #718078;
          font-size: 12px;
        }

        .employee-order-status select {
          border: 1px solid #e2e1d9;
          border-radius: 9px;
          padding: 9px 12px;
          background: white;
          color: #263d32;
          cursor: pointer;
          outline: none;
          font-size: 12px;
        }

        .employee-order-badge {
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .employee-order-badge.pending {
          background: #f9eee5;
          color: #b76a2c;
        }

        .employee-order-badge.preparing {
          background: #e6f1ef;
          color: #2e6f73;
        }

        .employee-order-badge.completed {
          background: #e8f3eb;
          color: #34734b;
        }

        .employee-order-badge.cancelled {
          background: #fff0ed;
          color: #b94a48;
        }

        .employee-order-empty {
          background: white;
          border: 1px dashed #d9ded7;
          padding: 45px 20px;
          text-align: center;
          border-radius: 17px;
          color: #89958d;
        }

        .employee-order-empty svg {
          font-size: 35px;
          color: #9caf9f;
          margin-bottom: 12px;
        }

        .employee-order-empty h3 {
          color: #173f35;
          font-family: Georgia, serif;
          margin: 0 0 7px;
        }

        @media(max-width: 1000px) {
          .employee-orders-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 650px) {
          .employee-orders-hero {
            padding: 25px;
          }

          .employee-orders-hero h1 {
            font-size: 26px;
          }

          .employee-order-tools {
            flex-direction: column;
          }

          .employee-order-tools select {
            width: 100%;
          }

          .employee-order-details {
            grid-template-columns: 1fr;
          }

          .employee-order-bottom {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media(max-width: 450px) {
          .employee-orders-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="employee-orders">

        <section className="employee-orders-hero">
          <div className="employee-orders-hero-content">
            <div className="employee-orders-eyebrow">
              Employee Workspace
            </div>

            <h1>Restaurant Orders</h1>

            <p>
              Manage customer orders and follow their preparation progress.
            </p>
          </div>
        </section>

        <div className="employee-orders-stats">
          {stats.map((stat, index) => (
            <div className="employee-orders-stat" key={index}>
              <div
                className="employee-orders-stat-icon"
                style={{
                  color: stat.color,
                  background: stat.background
                }}
              >
                {stat.icon}
              </div>

              <div>
                <span>{stat.title}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>

        <h2 className="employee-orders-section-title">
          Order Management
        </h2>

        <div className="employee-order-tools">

          <div className="employee-order-search">
            <FiSearch />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order number or customer..."
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Preparing">Preparing</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        {filteredOrders.length === 0 ? (
          <div className="employee-order-empty">
            <FiShoppingBag />
            <h3>No orders found</h3>
            <p>Try another search or change the selected filter.</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div className="employee-order-card" key={order.id}>

              <div className="employee-order-top">
                <div className="employee-order-number">
                  <div className="employee-order-number-icon">
                    <FiShoppingBag />
                  </div>

                  <div>
                    <h3>{order.number}</h3>
                    <span>Restaurant order</span>
                  </div>
                </div>

                <div className="employee-order-total">
                  {order.total} MAD
                </div>
              </div>

              <div className="employee-order-details">

                <div className="employee-order-detail">
                  <FiUser />
                  <div>
                    <span>Customer</span>
                    <strong>{order.customer}</strong>
                  </div>
                </div>

                <div className="employee-order-detail">
                  <FiPackage />
                  <div>
                    <span>Items</span>
                    <strong>
                      {Array.isArray(order.dishes)
                        ? order.dishes.join(", ")
                        : order.dishes}
                    </strong>
                  </div>
                </div>

                <div className="employee-order-detail">
                  <FiCalendar />
                  <div>
                    <span>Order date</span>
                    <strong>{order.date}</strong>
                  </div>
                </div>

              </div>

              <div className="employee-order-bottom">

                <div className="employee-order-status">
                  <label>Status:</label>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      changeStatus(order, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <span className={`employee-order-badge ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>

              </div>

            </div>
          ))
        )}

      </div>
    </>
  );
}
