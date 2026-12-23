
import { useDispatch, useSelector } from "react-redux";
import { updateOrder } from "../../redux/orderSlice";
import { useState } from "react";

export default function Orders() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.number.toLowerCase().includes(search.toLowerCase()) || order.customer.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || order.status === filter;
    return matchesSearch && matchesFilter;
  });

  const changeStatus = (order, status) => {
    dispatch(updateOrder({ ...order, status }));
  };

  return (
    <>
      <style>{`
        .employee-orders{color:#263d32}
        .employee-orders h1{font-family:Georgia,serif;font-size:32px;margin:0 0 8px}
        .employee-orders .subtitle{color:#718078;margin-bottom:25px}
        .employee-order-tools{display:flex;gap:12px;margin-bottom:20px}
        .employee-order-tools input,.employee-order-tools select{padding:12px;border:1px solid #ddd8cc;border-radius:10px;background:white;outline:none}
        .employee-order-tools input{flex:1;min-width:0}
        .employee-order-card{background:white;border:1px solid #e8e4da;border-radius:16px;padding:20px;margin-bottom:14px}
        .employee-order-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
        .employee-order-top h3{margin:0;color:#164b3b}
        .employee-order-card p{color:#718078;font-size:14px}
        .employee-order-card strong{color:#164b3b}
        .employee-order-status{padding:9px;border:1px solid #ddd8cc;border-radius:9px;background:#fff;color:#263d32}
        .employee-order-empty{background:white;padding:30px;text-align:center;border-radius:15px;color:#718078}
        @media(max-width:550px){.employee-order-tools{flex-direction:column}}
      `}</style>

      <div className="employee-orders">
        <h1>Restaurant Orders</h1>
        <p className="subtitle">View customer orders and update their status.</p>

        <div className="employee-order-tools">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by order or customer..." />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Preparing">Preparing</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {filteredOrders.length === 0 ? <div className="employee-order-empty">No orders found.</div> : filteredOrders.map((order) => (
          <div className="employee-order-card" key={order.id}>
            <div className="employee-order-top">
              <h3>{order.number}</h3>
              <strong>{order.total} MAD</strong>
            </div>
            <p>Customer: {order.customer}</p>
            <p>Items: {Array.isArray(order.dishes) ? order.dishes.join(", ") : order.dishes}</p>
            <p>Quantity: {order.quantity} | Date: {order.date}</p>
            <label>
              Status:{" "}
              <select className="employee-order-status" value={order.status} onChange={(e) => changeStatus(order, e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Preparing">Preparing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </label>
          </div>
        ))}
      </div>
    </>
  );
}
