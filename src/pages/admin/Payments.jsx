
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addPayment,
  updatePayment,
  deletePayment
} from "../../redux/paymentSlice";

function Payments() {
  const dispatch = useDispatch();

  const payments = useSelector((state) => state.payments.payments);

  const emptyForm = {
    order: "",
    customer: "",
    customerEmail: "",
    amount: "",
    method: "Cash",
    status: "Pending",
    date: new Date().toISOString().split("T")[0]
  };

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterMethod, setFilterMethod] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [paymentToDelete, setPaymentToDelete] = useState(null);

  const filteredPayments = payments.filter((payment) => {
    const searchMatch =
      payment.order.toLowerCase().includes(search.toLowerCase()) ||
      payment.customer.toLowerCase().includes(search.toLowerCase()) ||
      payment.customerEmail.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      filterStatus === "All" || payment.status === filterStatus;

    const methodMatch =
      filterMethod === "All" || payment.method === filterMethod;

    return searchMatch && statusMatch && methodMatch;
  });

  const totalRevenue = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + Number(payment.amount), 0);

  const pendingAmount = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((total, payment) => total + Number(payment.amount), 0);

  const paidPayments = payments.filter(
    (payment) => payment.status === "Paid"
  ).length;

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  const openAddForm = () => {
    setEditingPayment(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (payment) => {
    setEditingPayment(payment);
    setForm({
      order: payment.order,
      customer: payment.customer,
      customerEmail: payment.customerEmail,
      amount: payment.amount,
      method: payment.method,
      status: payment.status,
      date: payment.date
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPayment(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const paymentData = {
      ...form,
      order: form.order.trim(),
      customer: form.customer.trim(),
      customerEmail: form.customerEmail.trim(),
      amount: Number(form.amount)
    };

    if (editingPayment) {
      dispatch(
        updatePayment({
          id: editingPayment.id,
          ...paymentData
        })
      );
    } else {
      dispatch(
        addPayment({
          id: Date.now(),
          ...paymentData
        })
      );
    }

    closeForm();
  };

  const handleStatusChange = (payment, newStatus) => {
    dispatch(
      updatePayment({
        ...payment,
        status: newStatus
      })
    );
  };

  const handleDelete = () => {
    dispatch(deletePayment(paymentToDelete.id));
    setPaymentToDelete(null);
  };

  const getStatusClass = (status) => {
    if (status === "Paid") return "paid";
    if (status === "Failed") return "failed";
    return "pending";
  };

  return (
    <div className="payments-page">
      <style>{`
        .payments-page {
          min-height: 100vh;
          padding: 30px;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .payments-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .payments-header h1 {
          margin: 0 0 8px;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          color: #0f3d3e;
        }

        .payments-header p {
          margin: 0;
          color: #777;
          font-size: 14px;
        }

        .payments-add-btn {
          background: #0f3d3e;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 13px 19px;
          cursor: pointer;
          font-weight: 600;
        }

        .payments-add-btn:hover {
          background: #2e6f73;
        }

        .payments-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .payments-stat {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .payments-stat span {
          display: block;
          color: #888;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .payments-stat strong {
          font-size: 24px;
          color: #0f3d3e;
        }

        .payments-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .payments-search,
        .payments-filter {
          background: white;
          border: 1px solid #e5ded4;
          border-radius: 9px;
          padding: 12px 14px;
          outline: none;
          font-size: 14px;
        }

        .payments-search {
          flex: 1;
        }

        .payments-search:focus,
        .payments-filter:focus,
        .payments-form input:focus,
        .payments-form select:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46, 111, 115, 0.1);
        }

        .payments-table-container {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          overflow-x: auto;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .payments-table {
          width: 100%;
          min-width: 950px;
          border-collapse: collapse;
        }

        .payments-table th {
          background: #f1eee8;
          color: #52605d;
          font-size: 12px;
          text-align: left;
          padding: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .payments-table td {
          padding: 17px 16px;
          border-bottom: 1px solid #f0ece6;
          font-size: 13px;
          vertical-align: middle;
        }

        .payments-table tr:last-child td {
          border-bottom: none;
        }

        .payment-order {
          color: #0f3d3e;
          font-weight: 700;
        }

        .payment-customer {
          font-weight: 600;
          color: #303c39;
        }

        .payment-email {
          color: #888;
          font-size: 12px;
        }

        .payment-status {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .payment-status.paid {
          background: #e5f2e9;
          color: #267344;
        }

        .payment-status.pending {
          background: #fff2d9;
          color: #a56b14;
        }

        .payment-status.failed {
          background: #fbe9e6;
          color: #b74332;
        }

        .payment-method {
          background: #e8f0ef;
          color: #0f3d3e;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }

        .payment-actions {
          display: flex;
          gap: 8px;
        }

        .payment-edit,
        .payment-delete {
          border: none;
          border-radius: 7px;
          padding: 8px 11px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .payment-edit {
          background: #e8f0ef;
          color: #0f3d3e;
        }

        .payment-delete {
          background: #fbe9e6;
          color: #b74332;
        }

        .payment-empty {
          text-align: center;
          padding: 35px;
          color: #888;
        }

        .payments-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 20, 0.55);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .payments-modal {
          background: white;
          width: 100%;
          max-width: 500px;
          border-radius: 15px;
          padding: 28px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .payments-modal h2 {
          margin: 0 0 22px;
          color: #0f3d3e;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
        }

        .payments-form {
          display: grid;
          gap: 14px;
        }

        .payments-form label {
          display: grid;
          gap: 7px;
          font-size: 13px;
          color: #485451;
          font-weight: 600;
        }

        .payments-form input,
        .payments-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5ded4;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .payments-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 10px;
        }

        .payments-cancel,
        .payments-save {
          border: none;
          border-radius: 8px;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: 600;
        }

        .payments-cancel {
          background: #eeeae4;
          color: #444;
        }

        .payments-save {
          background: #0f3d3e;
          color: white;
        }

        .payments-delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .payments-delete-modal p {
          color: #777;
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .payments-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .payments-page {
            padding: 18px;
          }

          .payments-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .payments-stats {
            grid-template-columns: 1fr;
          }

          .payments-toolbar {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="payments-header">
        <div>
          <h1>Payments</h1>
          <p>Manage transactions and monitor restaurant revenue.</p>
        </div>

        <button className="payments-add-btn" onClick={openAddForm}>
          + Add Payment
        </button>
      </div>

      <div className="payments-stats">
        <div className="payments-stat">
          <span>Total Payments</span>
          <strong>{payments.length}</strong>
        </div>

        <div className="payments-stat">
          <span>Paid Transactions</span>
          <strong>{paidPayments}</strong>
        </div>

        <div className="payments-stat">
          <span>Total Revenue</span>
          <strong>{totalRevenue.toLocaleString("fr-FR")} DH</strong>
        </div>

        <div className="payments-stat">
          <span>Pending Amount</span>
          <strong>{pendingAmount.toLocaleString("fr-FR")} DH</strong>
        </div>
      </div>

      <div className="payments-toolbar">
        <input
          className="payments-search"
          type="text"
          placeholder="Search by order, customer or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="payments-filter"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

        <select
          className="payments-filter"
          value={filterMethod}
          onChange={(e) => setFilterMethod(e.target.value)}
        >
          <option value="All">All Methods</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="Online">Online</option>
        </select>
      </div>

      <div className="payments-table-container">
        <table className="payments-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.length > 0 ? (
              filteredPayments.map((payment) => (
                <tr key={payment.id}>
                  <td className="payment-order">{payment.order}</td>

                  <td>
                    <div className="payment-customer">
                      {payment.customer}
                    </div>
                    <div className="payment-email">
                      {payment.customerEmail}
                    </div>
                  </td>

                  <td>
                    <strong>
                      {Number(payment.amount).toLocaleString("fr-FR")} DH
                    </strong>
                  </td>

                  <td>
                    <span className="payment-method">
                      {payment.method}
                    </span>
                  </td>

                  <td>{payment.date}</td>

                  <td>
                    <select
                      className="payments-filter"
                      value={payment.status}
                      onChange={(e) =>
                        handleStatusChange(payment, e.target.value)
                      }
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </td>

                  <td>
                    <div className="payment-actions">
                      <button
                        className="payment-edit"
                        onClick={() => openEditForm(payment)}
                      >
                        Edit
                      </button>

                      <button
                        className="payment-delete"
                        onClick={() => setPaymentToDelete(payment)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="payment-empty">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="payments-overlay">
          <div className="payments-modal">
            <h2>
              {editingPayment ? "Edit Payment" : "Add New Payment"}
            </h2>

            <form className="payments-form" onSubmit={handleSubmit}>
              <label>
                Order Number
                <input
                  type="text"
                  name="order"
                  value={form.order}
                  onChange={handleChange}
                  placeholder="Example: ORD004"
                  required
                />
              </label>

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
                Customer Email
                <input
                  type="email"
                  name="customerEmail"
                  value={form.customerEmail}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                  required
                />
              </label>

              <label>
                Amount (DH)
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="Enter amount"
                  required
                />
              </label>

              <label>
                Payment Method
                <select
                  name="method"
                  value={form.method}
                  onChange={handleChange}
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Online">Online</option>
                </select>
              </label>

              <label>
                Payment Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Failed">Failed</option>
                </select>
              </label>

              <label>
                Payment Date
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="payments-modal-actions">
                <button
                  type="button"
                  className="payments-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="payments-save">
                  {editingPayment ? "Save Changes" : "Add Payment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {paymentToDelete && (
        <div className="payments-overlay">
          <div className="payments-modal payments-delete-modal">
            <h2>Delete Payment?</h2>

            <p>
              Are you sure you want to delete the payment for order{" "}
              <strong>{paymentToDelete.order}</strong>?
              This action cannot be undone.
            </p>

            <div className="payments-modal-actions">
              <button
                className="payments-cancel"
                onClick={() => setPaymentToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="payment-delete"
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

export default Payments;
