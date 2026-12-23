import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addPayment,
  updatePayment,
  deletePayment
} from "../../redux/paymentSlice";
import {
  FiCreditCard,
  FiDollarSign,
  FiClock,
  FiCheckCircle,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiShoppingBag,
  FiAlertCircle
} from "react-icons/fi";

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
    const searchText = search.toLowerCase();

    const searchMatch =
      (payment.order || "").toLowerCase().includes(searchText) ||
      (payment.customer || "").toLowerCase().includes(searchText) ||
      (payment.customerEmail || "").toLowerCase().includes(searchText);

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
      dispatch(updatePayment({
        id: editingPayment.id,
        ...paymentData
      }));
    } else {
      dispatch(addPayment({
        id: Date.now(),
        ...paymentData
      }));
    }

    closeForm();
  };

  const handleStatusChange = (payment, newStatus) => {
    dispatch(updatePayment({
      ...payment,
      status: newStatus
    }));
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
          color: #173f35;
          font-family: 'DM Sans', sans-serif;
        }

        .payments-hero {
          position: relative;
          min-height: 220px;
          padding: 35px;
          margin-bottom: 28px;
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background:
            linear-gradient(90deg, rgba(12, 43, 35, .96), rgba(12, 43, 35, .65)),
            url('/images/restaurant/interior.png') center/cover;
          color: white;
        }

        .payments-hero h1 {
          margin: 0 0 10px;
          font-family: 'Playfair Display', serif;
          font-size: 34px;
          color: white;
        }

        .payments-hero p {
          margin: 0;
          color: #e2e9e3;
          font-size: 14px;
        }

        .payments-hero-label {
          color: #d5b98c;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .payments-hero-icon {
          width: 100px;
          height: 100px;
          border: 1px solid rgba(255,255,255,.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e2c79a;
          font-size: 42px;
          flex-shrink: 0;
        }

        .payments-add-btn {
          margin-top: 22px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 19px;
          border: none;
          border-radius: 8px;
          background: #c69b62;
          color: #102e26;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .payments-add-btn:hover {
          background: #e0bd8b;
          transform: translateY(-2px);
        }

        .payments-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
          margin-bottom: 27px;
        }

        .payments-stat {
          background: white;
          border: 1px solid #eae4da;
          border-radius: 13px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          box-shadow: 0 5px 18px rgba(20, 45, 35, .04);
        }

        .payments-stat-icon {
          width: 46px;
          height: 46px;
          border-radius: 11px;
          background: #eaf1ed;
          color: #245b49;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
          flex-shrink: 0;
        }

        .payments-stat:nth-child(2) .payments-stat-icon {
          background: #e8f3e9;
          color: #39834e;
        }

        .payments-stat:nth-child(3) .payments-stat-icon {
          background: #f7eddd;
          color: #ae8245;
        }

        .payments-stat:nth-child(4) .payments-stat-icon {
          background: #f9eae5;
          color: #b65d48;
        }

        .payments-stat span {
          display: block;
          color: #858b85;
          font-size: 12px;
          margin-bottom: 7px;
        }

        .payments-stat strong {
          color: #173f35;
          font-size: 21px;
          font-weight: 700;
        }

        .payments-section {
          background: white;
          border: 1px solid #eae4da;
          border-radius: 14px;
          padding: 23px;
          box-shadow: 0 5px 18px rgba(20, 45, 35, .04);
        }

        .payments-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .payments-section-header h2 {
          margin: 0 0 5px;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 22px;
        }

        .payments-section-header p {
          margin: 0;
          color: #969b95;
          font-size: 12px;
        }

        .payments-toolbar {
          display: flex;
          gap: 11px;
          margin-bottom: 20px;
        }

        .payments-search-box {
          position: relative;
          flex: 1;
        }

        .payments-search-box svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #929b94;
        }

        .payments-search,
        .payments-filter {
          box-sizing: border-box;
          background: #fff;
          border: 1px solid #e6e3dc;
          border-radius: 8px;
          padding: 11px 13px;
          outline: none;
          font-size: 13px;
          color: #30483e;
        }

        .payments-search {
          width: 100%;
          padding-left: 39px;
        }

        .payments-search:focus,
        .payments-filter:focus,
        .payments-form input:focus,
        .payments-form select:focus {
          border-color: #568b76;
          box-shadow: 0 0 0 3px rgba(46, 111, 115, .09);
        }

        .payments-table-container {
          overflow-x: auto;
        }

        .payments-table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
        }

        .payments-table th {
          padding: 14px 13px;
          background: #f5f5f0;
          color: #78827a;
          font-size: 10px;
          font-weight: 700;
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .payments-table td {
          padding: 16px 13px;
          border-bottom: 1px solid #f0eee8;
          font-size: 12px;
          color: #5e6b62;
          vertical-align: middle;
        }

        .payments-table tr:last-child td {
          border-bottom: none;
        }

        .payment-order {
          color: #245b49;
          font-weight: 700;
        }

        .payment-customer {
          color: #263d32;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .payment-email {
          color: #969c95;
          font-size: 11px;
        }

        .payment-amount {
          color: #173f35;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        .payment-method {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 20px;
          background: #edf3ef;
          color: #315e4b;
          font-size: 11px;
          font-weight: 700;
        }

        .payment-status {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .payment-status.paid {
          background: #e6f3e9;
          color: #39834e;
        }

        .payment-status.pending {
          background: #fff2dc;
          color: #a87928;
        }

        .payment-status.failed {
          background: #fbeae6;
          color: #b65342;
        }

        .payment-status-select {
          width: 105px;
          padding: 7px;
          border: 1px solid #e7e5de;
          border-radius: 7px;
          background: white;
          color: #4c6054;
          font-size: 11px;
          outline: none;
        }

        .payment-actions {
          display: flex;
          gap: 7px;
        }

        .payment-action-btn {
          width: 31px;
          height: 31px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          transition: .2s;
        }

        .payment-edit {
          background: #eaf1ed;
          color: #245b49;
        }

        .payment-delete {
          background: #faece8;
          color: #b65342;
        }

        .payment-action-btn:hover {
          transform: translateY(-2px);
        }

        .payment-empty {
          text-align: center;
          padding: 35px !important;
          color: #929b94 !important;
        }

        .payments-overlay {
          position: fixed;
          inset: 0;
          background: rgba(9, 25, 20, .65);
          backdrop-filter: blur(4px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .payments-modal {
          background: white;
          width: 100%;
          max-width: 520px;
          border-radius: 16px;
          padding: 28px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
        }

        .payments-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 23px;
        }

        .payments-modal-header h2 {
          margin: 0;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
        }

        .payments-close {
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 50%;
          background: #f1f1ec;
          color: #52645a;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .payments-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .payments-form label {
          display: grid;
          gap: 7px;
          color: #52645a;
          font-size: 12px;
          font-weight: 700;
        }

        .payments-form input,
        .payments-form select {
          box-sizing: border-box;
          width: 100%;
          padding: 11px;
          border: 1px solid #e5e4dd;
          border-radius: 8px;
          outline: none;
          font-size: 13px;
          background: white;
          color: #344b40;
        }

        .payments-form .full-width {
          grid-column: 1 / -1;
        }

        .payments-modal-actions {
          grid-column: 1 / -1;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 8px;
        }

        .payments-cancel,
        .payments-save {
          border: none;
          border-radius: 8px;
          padding: 11px 18px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .payments-cancel {
          background: #f0efe9;
          color: #52645a;
        }

        .payments-save {
          background: #173f35;
          color: white;
        }

        .payments-save:hover {
          background: #28604e;
        }

        .payments-delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .payments-delete-icon {
          width: 55px;
          height: 55px;
          margin: 0 auto 15px;
          border-radius: 50%;
          background: #faece8;
          color: #b65342;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
        }

        .payments-delete-modal p {
          color: #858d86;
          font-size: 13px;
          line-height: 1.7;
        }

        @media (max-width: 1000px) {
          .payments-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .payments-page {
            padding: 17px;
          }

          .payments-hero {
            padding: 25px;
            min-height: 190px;
          }

          .payments-hero h1 {
            font-size: 27px;
          }

          .payments-hero-icon {
            display: none;
          }

          .payments-stats {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .payments-stat {
            padding: 14px;
            gap: 9px;
          }

          .payments-stat-icon {
            width: 37px;
            height: 37px;
            font-size: 17px;
          }

          .payments-stat strong {
            font-size: 16px;
          }

          .payments-section {
            padding: 15px;
          }

          .payments-toolbar {
            flex-direction: column;
          }

          .payments-form {
            grid-template-columns: 1fr;
          }

          .payments-form .full-width,
          .payments-modal-actions {
            grid-column: auto;
          }
        }
      `}</style>

      <div className="payments-hero">
        <div>
          <div className="payments-hero-label">Financial Management</div>
          <h1>Payments & Transactions</h1>
          <p>Monitor payments, track revenue and manage every transaction.</p>

          <button className="payments-add-btn" onClick={openAddForm}>
            <FiPlus /> Add New Payment
          </button>
        </div>

        <div className="payments-hero-icon">
          <FiCreditCard />
        </div>
      </div>

      <div className="payments-stats">
        <div className="payments-stat">
          <div className="payments-stat-icon"><FiShoppingBag /></div>
          <div>
            <span>Total Payments</span>
            <strong>{payments.length}</strong>
          </div>
        </div>

        <div className="payments-stat">
          <div className="payments-stat-icon"><FiCheckCircle /></div>
          <div>
            <span>Paid Transactions</span>
            <strong>{paidPayments}</strong>
          </div>
        </div>

        <div className="payments-stat">
          <div className="payments-stat-icon"><FiDollarSign /></div>
          <div>
            <span>Total Revenue</span>
            <strong>{totalRevenue.toLocaleString("fr-FR")} DH</strong>
          </div>
        </div>

        <div className="payments-stat">
          <div className="payments-stat-icon"><FiClock /></div>
          <div>
            <span>Pending Amount</span>
            <strong>{pendingAmount.toLocaleString("fr-FR")} DH</strong>
          </div>
        </div>
      </div>

      <div className="payments-section">
        <div className="payments-section-header">
          <div>
            <h2>Payment Records</h2>
            <p>View and manage all restaurant transactions.</p>
          </div>
        </div>

        <div className="payments-toolbar">
          <div className="payments-search-box">
            <FiSearch />
            <input
              className="payments-search"
              type="text"
              placeholder="Search order, customer or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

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
                      <div className="payment-customer">{payment.customer}</div>
                      <div className="payment-email">{payment.customerEmail}</div>
                    </td>

                    <td className="payment-amount">
                      {Number(payment.amount).toLocaleString("fr-FR")} DH
                    </td>

                    <td>
                      <span className="payment-method">
                        <FiCreditCard />
                        {payment.method}
                      </span>
                    </td>

                    <td>{payment.date}</td>

                    <td>
                      <select
                        className="payment-status-select"
                        value={payment.status}
                        onChange={(e) =>
                          handleStatusChange(payment, e.target.value)
                        }
                      >
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                        <option value="Failed">Failed</option>
                      </select>
                      <div style={{ marginTop: 5 }}>
                        <span className={`payment-status ${getStatusClass(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="payment-actions">
                        <button
                          className="payment-action-btn payment-edit"
                          title="Edit"
                          onClick={() => openEditForm(payment)}
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          className="payment-action-btn payment-delete"
                          title="Delete"
                          onClick={() => setPaymentToDelete(payment)}
                        >
                          <FiTrash2 />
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
      </div>

      {showForm && (
        <div className="payments-overlay" onClick={closeForm}>
          <div className="payments-modal" onClick={(e) => e.stopPropagation()}>
            <div className="payments-modal-header">
              <h2>{editingPayment ? "Edit Payment" : "New Payment"}</h2>
              <button className="payments-close" onClick={closeForm}>
                <FiX />
              </button>
            </div>

            <form className="payments-form" onSubmit={handleSubmit}>
              <label>
                Order Number
                <input
                  type="text"
                  name="order"
                  value={form.order}
                  onChange={handleChange}
                  placeholder="Example: ORD-004"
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

              <label className="full-width">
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
                  min="0.01"
                  step="0.01"
                  placeholder="Enter amount"
                  required
                />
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

              <label>
                Payment Method
                <select name="method" value={form.method} onChange={handleChange}>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Online">Online</option>
                </select>
              </label>

              <label>
                Payment Status
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Failed">Failed</option>
                </select>
              </label>

              <div className="payments-modal-actions">
                <button type="button" className="payments-cancel" onClick={closeForm}>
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
        <div
          className="payments-overlay"
          onClick={() => setPaymentToDelete(null)}
        >
          <div
            className="payments-modal payments-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="payments-delete-icon">
              <FiAlertCircle />
            </div>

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

              <button className="payments-save" onClick={handleDelete}>
                Delete Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Payments;
