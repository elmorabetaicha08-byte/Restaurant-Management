
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addCustomer,
  updateCustomer,
  deleteCustomer
} from "../../redux/customerSlice";

function Customers() {
  const dispatch = useDispatch();

  const customers = useSelector((state) => state.customers.customers);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const emptyForm = {
    name: "",
    phone: "",
    email: "",
    history: "0 commandes"
  };

  const [form, setForm] = useState(emptyForm);

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.email.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  );

  const totalOrders = customers.reduce((total, customer) => {
    const number = parseInt(customer.history, 10) || 0;
    return total + number;
  }, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEditForm = (customer) => {
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      history: customer.history
    });

    setEditId(customer.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = customers.some(
      (customer) =>
        customer.email.toLowerCase() === form.email.toLowerCase() &&
        customer.id !== editId
    );

    if (emailExists) {
      alert("This email already exists.");
      return;
    }

    if (editId !== null) {
      dispatch(
        updateCustomer({
          ...form,
          id: editId
        })
      );
    } else {
      dispatch(addCustomer(form));
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    dispatch(deleteCustomer(deleteId));
    setDeleteId(null);
  };

  return (
    <div className="customers-page">

      <div className="customers-header">
        <div>
          <span className="page-label">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>Manage your restaurant customers and their information.</p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          + Add Customer
        </button>
      </div>

      <div className="customer-stats">

        <div className="stat-card">
          <div className="stat-icon">♙</div>
          <div>
            <p>Total Customers</p>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <p>Total Orders</p>
            <h2>{totalOrders}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">✉</div>
          <div>
            <p>Customer Emails</p>
            <h2>{customers.filter((customer) => customer.email).length}</h2>
          </div>
        </div>

      </div>

      <div className="customers-content">

        <div className="customers-toolbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="customers-table-container">

          <table className="customers-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Order History</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>

                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>

                        <strong>{customer.name}</strong>
                      </div>
                    </td>

                    <td>{customer.phone}</td>

                    <td className="customer-email">
                      {customer.email}
                    </td>

                    <td>
                      <span className="history-badge">
                        {customer.history}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">

                        <button
                          className="edit-button"
                          onClick={() => openEditForm(customer)}
                          title="Edit customer"
                        >
                          ✎
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => setDeleteId(customer.id)}
                          title="Delete customer"
                        >
                          ♲
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>

        <div className="customers-footer">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="customer-modal">

            <div className="modal-header">
              <div>
                <span className="page-label">CUSTOMER DETAILS</span>
                <h2>
                  {editId !== null ? "Edit Customer" : "Add New Customer"}
                </h2>
              </div>

              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+212 6 XX XX XX XX"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Order History</label>
                <input
                  type="text"
                  name="history"
                  value={form.history}
                  onChange={handleChange}
                  placeholder="Example: 5 commandes"
                  required
                />
              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-button">
                  {editId !== null ? "Save Changes" : "Add Customer"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {deleteId !== null && (
        <div className="modal-overlay">

          <div className="delete-modal">

            <div className="delete-icon">!</div>

            <h2>Delete Customer?</h2>

            <p>
              Are you sure you want to delete this customer?
              This action cannot be undone.
            </p>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                className="confirm-delete-button"
                onClick={handleDelete}
              >
                Yes, Delete
              </button>

            </div>

          </div>

        </div>
      )}

      <style>{`
        .customers-page {
          min-height: 100vh;
          padding: 30px;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .customers-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .page-label {
          color: #c6601f;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .customers-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 34px;
          margin: 8px 0;
        }

        .customers-header p {
          color: #858585;
          font-size: 14px;
          margin: 0;
        }

        .add-button, .save-button {
          background: #0f3d3e;
          color: white;
          border: none;
          padding: 13px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.2s;
        }

        .add-button:hover, .save-button:hover {
          background: #2e6f73;
        }

        .customer-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .stat-card {
          background: white;
          padding: 22px;
          border: 1px solid #eeeae3;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .stat-icon {
          width: 45px;
          height: 45px;
          border-radius: 10px;
          background: #eaf0ef;
          color: #0f3d3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .stat-icon.green {
          background: #e5f4e9;
          color: #25834a;
        }

        .stat-icon.orange {
          background: #fff1df;
          color: #c67b20;
        }

        .stat-card p {
          margin: 0 0 7px;
          color: #858585;
          font-size: 13px;
        }

        .stat-card h2 {
          margin: 0;
          font-size: 25px;
        }

        .customers-content {
          background: white;
          border: 1px solid #eeeae3;
          border-radius: 12px;
          padding: 22px;
        }

        .customers-toolbar {
          display: flex;
          margin-bottom: 22px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #faf9f6;
          border: 1px solid #e9e5dd;
          border-radius: 8px;
          padding: 0 13px;
          max-width: 430px;
          width: 100%;
        }

        .search-box span {
          font-size: 22px;
          color: #777;
        }

        .search-box input {
          width: 100%;
          border: none;
          outline: none;
          padding: 12px 0;
          background: transparent;
        }

        .customers-table-container {
          width: 100%;
          overflow-x: auto;
        }

        .customers-table {
          width: 100%;
          min-width: 700px;
          border-collapse: collapse;
        }

        .customers-table th {
          text-align: left;
          padding: 15px 12px;
          color: #898989;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          border-bottom: 1px solid #eeeae3;
        }

        .customers-table td {
          padding: 17px 12px;
          border-bottom: 1px solid #f1eee8;
          font-size: 13px;
          color: #555;
        }

        .customer-info {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .customer-avatar {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          background: #e5efed;
          color: #0f3d3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 15px;
        }

        .customer-info strong {
          color: #222;
          font-size: 13px;
        }

        .customer-email {
          color: #2e6f73 !important;
        }

        .history-badge {
          display: inline-block;
          background: #f2eee6;
          color: #0f3d3e;
          padding: 7px 11px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .edit-button, .delete-button {
          width: 33px;
          height: 33px;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          font-size: 16px;
        }

        .edit-button {
          background: #eaf0ef;
          color: #0f3d3e;
        }

        .delete-button {
          background: #fce9e7;
          color: #c64e42;
        }

        .empty-message {
          text-align: center;
          padding: 35px !important;
          color: #888 !important;
        }

        .customers-footer {
          color: #888;
          font-size: 12px;
          padding-top: 18px;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 20, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1000;
        }

        .customer-modal, .delete-modal {
          background: white;
          border-radius: 14px;
          padding: 28px;
          width: 100%;
          max-width: 470px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 15px 50px rgba(0,0,0,0.15);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .modal-header h2, .delete-modal h2 {
          font-family: 'Playfair Display', serif;
          margin: 7px 0 0;
          font-size: 25px;
        }

        .close-button {
          background: none;
          border: none;
          font-size: 27px;
          cursor: pointer;
          color: #777;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 18px;
        }

        .form-group label {
          font-size: 12px;
          font-weight: 700;
          color: #444;
        }

        .form-group input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5e1d9;
          border-radius: 7px;
          outline: none;
          font-family: inherit;
        }

        .form-group input:focus {
          border-color: #2e6f73;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 25px;
        }

        .cancel-button {
          background: #f1eee8;
          color: #444;
          border: none;
          padding: 12px 18px;
          border-radius: 7px;
          cursor: pointer;
        }

        .save-button {
          padding: 12px 18px;
        }

        .delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .delete-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #fce9e7;
          color: #c64e42;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
          font-size: 25px;
          font-weight: 700;
        }

        .delete-modal p {
          color: #858585;
          font-size: 13px;
          line-height: 1.6;
        }

        .confirm-delete-button {
          background: #c64e42;
          color: white;
          border: none;
          padding: 12px 18px;
          border-radius: 7px;
          cursor: pointer;
        }

        @media (max-width: 800px) {
          .customer-stats {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .customers-page {
            padding: 18px;
          }

          .customers-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .customers-header h1 {
            font-size: 28px;
          }

          .customer-stats {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}</style>

    </div>
  );
}

export default Customers;
