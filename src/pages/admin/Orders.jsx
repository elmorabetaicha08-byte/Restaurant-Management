
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addOrder,
  updateOrder,
  deleteOrder
} from "../../redux/orderSlice";

function Orders() {
  const dispatch = useDispatch();

  const orders = useSelector((state) => state.orders.orders);
  const dishes = useSelector((state) => state.dishes.dishes);

  const emptyForm = {
    customer: "",
    dishes: [],
    quantity: 1,
    total: "",
    status: "Pending",
    date: new Date().toISOString().split("T")[0]
  };

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const searchMatch =
      order.number.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      filterStatus === "All" || order.status === filterStatus;

    return searchMatch && statusMatch;
  });

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + Number(order.total), 0);

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const openAddForm = () => {
    setEditingOrder(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (order) => {
    setEditingOrder(order);
    setForm({
      customer: order.customer,
      dishes: [...order.dishes],
      quantity: order.quantity,
      total: order.total,
      status: order.status,
      date: order.date
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingOrder(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleDishChange = (e) => {
    const selectedDishes = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setForm({
      ...form,
      dishes: selectedDishes
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.dishes.length === 0) {
      alert("Please select at least one dish.");
      return;
    }

    const orderData = {
      ...form,
      customer: form.customer.trim(),
      quantity: Number(form.quantity),
      total: Number(form.total)
    };

    if (editingOrder) {
      dispatch(
        updateOrder({
          id: editingOrder.id,
          number: editingOrder.number,
          ...orderData
        })
      );
    } else {
      dispatch(addOrder(orderData));
    }

    closeForm();
  };

  const handleStatusChange = (order, newStatus) => {
    dispatch(
      updateOrder({
        ...order,
        status: newStatus
      })
    );
  };

  const handleDelete = () => {
    dispatch(deleteOrder(orderToDelete.id));
    setOrderToDelete(null);
  };

  const getStatusClass = (status) => {
    if (status === "Completed") return "completed";
    if (status === "Preparing") return "preparing";
    if (status === "Cancelled") return "cancelled";
    return "pending";
  };

  return (
    <div className="orders-page">
      <style>{`
        .orders-page {
          min-height: 100vh;
          padding: 30px;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .orders-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .orders-header h1 {
          margin: 0 0 8px;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          color: #0f3d3e;
        }

        .orders-header p {
          margin: 0;
          color: #777;
          font-size: 14px;
        }

        .orders-add-btn {
          background: #0f3d3e;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 13px 19px;
          cursor: pointer;
          font-weight: 600;
        }

        .orders-add-btn:hover {
          background: #2e6f73;
        }

        .orders-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .orders-stat {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .orders-stat span {
          display: block;
          color: #888;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .orders-stat strong {
          font-size: 25px;
          color: #0f3d3e;
        }

        .orders-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .orders-search,
        .orders-filter {
          background: white;
          border: 1px solid #e5ded4;
          border-radius: 9px;
          padding: 12px 14px;
          outline: none;
          font-size: 14px;
        }

        .orders-search {
          flex: 1;
        }

        .orders-search:focus,
        .orders-filter:focus,
        .orders-form input:focus,
        .orders-form select:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46, 111, 115, 0.1);
        }

        .orders-table-container {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          overflow-x: auto;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .orders-table {
          width: 100%;
          min-width: 950px;
          border-collapse: collapse;
        }

        .orders-table th {
          background: #f1eee8;
          color: #52605d;
          font-size: 12px;
          text-align: left;
          padding: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .orders-table td {
          padding: 16px;
          border-bottom: 1px solid #f0ece6;
          font-size: 13px;
          vertical-align: middle;
        }

        .orders-table tr:last-child td {
          border-bottom: none;
        }

        .order-number {
          color: #0f3d3e;
          font-weight: 700;
        }

        .order-dishes {
          color: #777;
          max-width: 190px;
          line-height: 1.6;
        }

        .order-status {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .order-status.completed {
          background: #e5f2e9;
          color: #267344;
        }

        .order-status.preparing {
          background: #e7eff8;
          color: #376b9c;
        }

        .order-status.pending {
          background: #fff2d9;
          color: #a56b14;
        }

        .order-status.cancelled {
          background: #fbe9e6;
          color: #b74332;
        }

        .order-status-select {
          border: 1px solid #e5ded4;
          border-radius: 7px;
          padding: 7px;
          background: white;
          font-size: 12px;
          outline: none;
        }

        .orders-actions {
          display: flex;
          gap: 7px;
        }

        .orders-edit,
        .orders-delete {
          border: none;
          border-radius: 7px;
          padding: 8px 10px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .orders-edit {
          background: #e8f0ef;
          color: #0f3d3e;
        }

        .orders-delete {
          background: #fbe9e6;
          color: #b74332;
        }

        .orders-empty {
          text-align: center;
          padding: 35px;
          color: #888;
        }

        .orders-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 20, 0.55);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .orders-modal {
          background: white;
          width: 100%;
          max-width: 500px;
          border-radius: 15px;
          padding: 28px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .orders-modal h2 {
          margin: 0 0 22px;
          color: #0f3d3e;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
        }

        .orders-form {
          display: grid;
          gap: 14px;
        }

        .orders-form label {
          display: grid;
          gap: 7px;
          font-size: 13px;
          color: #485451;
          font-weight: 600;
        }

        .orders-form input,
        .orders-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5ded4;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .orders-form select[multiple] {
          min-height: 110px;
        }

        .orders-help {
          color: #888;
          font-size: 11px;
          font-weight: 400;
        }

        .orders-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 10px;
        }

        .orders-cancel,
        .orders-save {
          border: none;
          border-radius: 8px;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: 600;
        }

        .orders-cancel {
          background: #eeeae4;
          color: #444;
        }

        .orders-save {
          background: #0f3d3e;
          color: white;
        }

        .orders-delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .orders-delete-modal p {
          color: #777;
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .orders-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .orders-page {
            padding: 18px;
          }

          .orders-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .orders-stats {
            grid-template-columns: 1fr;
          }

          .orders-toolbar {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="orders-header">
        <div>
          <h1>Orders</h1>
          <p>Manage customer orders and track their progress.</p>
        </div>

        <button className="orders-add-btn" onClick={openAddForm}>
          + Add Order
        </button>
      </div>

      <div className="orders-stats">
        <div className="orders-stat">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="orders-stat">
          <span>Pending Orders</span>
          <strong>{pendingOrders}</strong>
        </div>

        <div className="orders-stat">
          <span>Preparing Orders</span>
          <strong>{preparingOrders}</strong>
        </div>

        <div className="orders-stat">
          <span>Completed Revenue</span>
          <strong>{totalRevenue.toLocaleString("fr-FR")} DH</strong>
        </div>
      </div>

      <div className="orders-toolbar">
        <input
          className="orders-search"
          type="text"
          placeholder="Search by order number or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="orders-filter"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Dishes</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-number">{order.number}</td>
                  <td>{order.customer}</td>
                  <td className="order-dishes">
                    {order.dishes.join(", ")}
                  </td>
                  <td>{order.quantity}</td>
                  <td>{Number(order.total).toLocaleString("fr-FR")} DH</td>
                  <td>{order.date}</td>
                  <td>
                    <select
                      className="order-status-select"
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <div className="orders-actions">
                      <button
                        className="orders-edit"
                        onClick={() => openEditForm(order)}
                      >
                        Edit
                      </button>

                      <button
                        className="orders-delete"
                        onClick={() => setOrderToDelete(order)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="orders-empty">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="orders-overlay">
          <div className="orders-modal">
            <h2>{editingOrder ? "Edit Order" : "Add New Order"}</h2>

            <form className="orders-form" onSubmit={handleSubmit}>
              <label>
                Customer Name
                <input
                  type="text"
                  name="customer"
                  value={form.customer}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  required
                />
              </label>

              <label>
                Dishes
                <select
                  multiple
                  value={form.dishes}
                  onChange={handleDishChange}
                  required
                >
                  {dishes.map((dish) => (
                    <option key={dish.id} value={dish.name}>
                      {dish.name}
                    </option>
                  ))}
                </select>
                <span className="orders-help">
                  Hold Ctrl to select multiple dishes.
                </span>
              </label>

              <label>
                Quantity
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </label>

              <label>
                Total (DH)
                <input
                  type="number"
                  name="total"
                  value={form.total}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </label>

              <label>
                Date
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </label>

              <div className="orders-modal-actions">
                <button
                  type="button"
                  className="orders-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="orders-save">
                  {editingOrder ? "Save Changes" : "Add Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {orderToDelete && (
        <div className="orders-overlay">
          <div className="orders-modal orders-delete-modal">
            <h2>Delete Order?</h2>

            <p>
              Are you sure you want to delete order{" "}
              <strong>{orderToDelete.number}</strong>?
              This action cannot be undone.
            </p>

            <div className="orders-modal-actions">
              <button
                className="orders-cancel"
                onClick={() => setOrderToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="orders-delete"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
