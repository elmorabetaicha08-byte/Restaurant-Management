import  { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCustomer,
  updateCustomer,
  deleteCustomer
} from "../../redux/customerSlice";

import {
  FiUsers,
  FiShoppingBag,
  FiMail,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiCheck
} from "react-icons/fi";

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

  const emailCount = customers.filter(
    (customer) => customer.email
  ).length;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const openAddForm = () => {
    setForm({ ...emptyForm });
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

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm({ ...emptyForm });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = customers.some(
      (customer) =>
        customer.email.toLowerCase() === form.email.trim().toLowerCase() &&
        customer.id !== editId
    );

    if (emailExists) {
      alert("This email already exists.");
      return;
    }

    const customerData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim()
    };

    if (editId !== null) {
      dispatch(
        updateCustomer({
          ...customerData,
          id: editId
        })
      );
    } else {
      dispatch(addCustomer(customerData));
    }

    closeForm();
  };

  const handleDelete = () => {
    dispatch(deleteCustomer(deleteId));
    setDeleteId(null);
  };

  const selectedCustomer = customers.find(
    (customer) => customer.id === deleteId
  );

  return (
    <div className="customers-page">

      <style>{`
        .customers-page {
          min-height: 100vh;
          padding: 30px;
          background: #F7F5F0;
          color: #172521;
          font-family: 'DM Sans', sans-serif;
        }

        /* HEADER */

        .customers-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 38px;
          margin-bottom: 28px;
          border-radius: 18px;
          background:
            linear-gradient(90deg, rgba(10,35,29,.96), rgba(15,61,62,.78)),
            url('/images/restaurant/interior.png') center/cover;
          color: white;
        }

        .customers-header h1 {
          margin: 0 0 10px;
          font-family: 'Playfair Display', serif;
          font-size: 35px;
          font-weight: 600;
          color: white;
        }

        .customers-header p {
          margin: 0;
          color: #d4e1dc;
          font-size: 14px;
        }

        .page-label {
          display: block;
          color: #e3a477;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .add-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #C6601F;
          color: white;
          border: none;
          padding: 14px 21px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 600;
          transition: .25s;
          white-space: nowrap;
        }

        .add-button:hover {
          background: #a94d17;
          transform: translateY(-2px);
        }

        /* STATISTICS */

        .customer-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 28px;
        }

        .stat-card {
          background: white;
          padding: 23px;
          border: 1px solid #ebe5dc;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 5px 18px rgba(10,15,20,.035);
          transition: .25s;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 9px 22px rgba(10,15,20,.07);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border-radius: 12px;
          background: #e8f0ef;
          color: #0f3d3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
        }

        .stat-icon.green {
          background: #e5f2e9;
          color: #267344;
        }

        .stat-icon.orange {
          background: #fff0df;
          color: #c6601f;
        }

        .stat-card p {
          margin: 0 0 8px;
          color: #89918d;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .4px;
        }

        .stat-card h2 {
          margin: 0;
          color: #0f3d3e;
          font-family: 'Playfair Display', serif;
          font-size: 27px;
        }

        /* CONTENT */

        .customers-content {
          background: white;
          border: 1px solid #ebe5dc;
          border-radius: 15px;
          padding: 23px;
          box-shadow: 0 5px 20px rgba(10,15,20,.035);
        }

        .content-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .content-heading h2 {
          margin: 0 0 6px;
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          color: #0f3d3e;
        }

        .content-heading p {
          margin: 0;
          color: #929a95;
          font-size: 13px;
        }

        .customers-count {
          background: #e8f0ef;
          color: #0f3d3e;
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        /* SEARCH */

        .customers-toolbar {
          display: flex;
          margin-bottom: 22px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 11px;
          background: #FAF9F6;
          border: 1px solid #e8e3da;
          border-radius: 9px;
          padding: 0 14px;
          max-width: 440px;
          width: 100%;
          transition: .2s;
        }

        .search-box:focus-within {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46,111,115,.1);
        }

        .search-box svg {
          color: #89918d;
          font-size: 17px;
        }

        .search-box input {
          width: 100%;
          border: none;
          outline: none;
          padding: 13px 0;
          background: transparent;
          color: #263d35;
          font-size: 13px;
        }

        /* TABLE */

        .customers-table-container {
          width: 100%;
          overflow-x: auto;
        }

        .customers-table {
          width: 100%;
          min-width: 750px;
          border-collapse: collapse;
        }

        .customers-table th {
          background: #173F35;
          color: #f5f1e9;
          text-align: left;
          padding: 17px 14px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: .7px;
          font-weight: 600;
        }

        .customers-table th:first-child {
          border-radius: 8px 0 0 0;
        }

        .customers-table th:last-child {
          border-radius: 0 8px 0 0;
        }

        .customers-table td {
          padding: 17px 14px;
          border-bottom: 1px solid #f0ece6;
          font-size: 13px;
          color: #52605a;
          vertical-align: middle;
        }

        .customers-table tbody tr {
          transition: .2s;
        }

        .customers-table tbody tr:hover {
          background: #faf9f5;
        }

        .customers-table tbody tr:last-child td {
          border-bottom: none;
        }

        .customer-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .customer-avatar {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #e8f0ef;
          color: #0f3d3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 17px;
          font-weight: 700;
        }

        .customer-info strong {
          color: #263d35;
          font-size: 13px;
          font-weight: 600;
        }

        .customer-email {
          color: #2e6f73 !important;
        }

        .history-badge {
          display: inline-block;
          background: #f2eee6;
          color: #0f3d3e;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .edit-button,
        .delete-button {
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          transition: .2s;
        }

        .edit-button {
          background: #e8f0ef;
          color: #0f3d3e;
        }

        .edit-button:hover {
          background: #d4e5e1;
        }

        .delete-button {
          background: #fbe9e6;
          color: #b74332;
        }

        .delete-button:hover {
          background: #f5d6d0;
        }

        .empty-message {
          text-align: center;
          padding: 40px !important;
          color: #929a95 !important;
        }

        .customers-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 19px;
          color: #929a95;
          font-size: 12px;
        }

        /* MODALS */

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8,24,20,.68);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1000;
        }

        .customer-modal,
        .delete-modal {
          background: white;
          border-radius: 17px;
          padding: 30px;
          width: 100%;
          max-width: 470px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
          animation: customerModal .25s ease;
        }

        @keyframes customerModal {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .modal-header h2,
        .delete-modal h2 {
          font-family: 'Playfair Display', serif;
          color: #0f3d3e;
          margin: 7px 0 0;
          font-size: 26px;
        }

        .modal-header .page-label {
          color: #c6601f;
        }

        .close-button {
          width: 35px;
          height: 35px;
          background: #f3f0ea;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          color: #52605a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          transition: .2s;
        }

        .close-button:hover {
          background: #e8e0d5;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 17px;
        }

        .form-group label {
          font-size: 12px;
          font-weight: 700;
          color: #40534c;
        }

        .form-group input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px;
          border: 1px solid #e5ded4;
          border-radius: 8px;
          outline: none;
          background: #FAF9F6;
          color: #263d35;
          font-family: inherit;
          font-size: 13px;
          transition: .2s;
        }

        .form-group input:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46,111,115,.1);
          background: white;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 25px;
        }

        .cancel-button,
        .save-button,
        .confirm-delete-button {
          border: none;
          padding: 12px 18px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
          transition: .2s;
        }

        .cancel-button {
          background: #eeeae4;
          color: #444;
        }

        .cancel-button:hover {
          background: #ded9d1;
        }

        .save-button {
          background: #0f3d3e;
          color: white;
        }

        .save-button:hover {
          background: #2e6f73;
        }

        /* DELETE MODAL */

        .delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .delete-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: #fbe9e6;
          color: #b74332;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 17px;
          font-size: 23px;
        }

        .delete-modal h2 {
          margin: 0 0 12px;
        }

        .delete-modal p {
          color: #858585;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .confirm-delete-button {
          background: #b74332;
          color: white;
        }

        .confirm-delete-button:hover {
          background: #96382b;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {
          .customer-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .customers-page {
            padding: 17px;
          }

          .customers-header {
            align-items: flex-start;
            flex-direction: column;
            padding: 27px;
          }

          .customers-header h1 {
            font-size: 29px;
          }

          .customer-stats {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .customers-content {
            padding: 15px;
          }

          .content-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .customers-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }

          .customer-modal,
          .delete-modal {
            padding: 22px;
          }
        }
      `}</style>

      {/* HEADER */}

      <div className="customers-header">
        <div>
          <span className="page-label">CUSTOMER MANAGEMENT</span>
          <h1>Our Customers</h1>
          <p>
            Manage customer information and discover your loyal clients.
          </p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          <FiPlus />
          Add Customer
        </button>
      </div>

      {/* STATISTICS */}

      <div className="customer-stats">

        <div className="stat-card">
          <div className="stat-icon">
            <FiUsers />
          </div>

          <div>
            <p>Total Customers</p>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FiShoppingBag />
          </div>

          <div>
            <p>Total Orders</p>
            <h2>{totalOrders}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <FiMail />
          </div>

          <div>
            <p>Customer Emails</p>
            <h2>{emailCount}</h2>
          </div>
        </div>

      </div>

      {/* CUSTOMERS TABLE */}

      <div className="customers-content">

        <div className="content-heading">
          <div>
            <h2>Customer Directory</h2>
            <p>All your registered restaurant customers.</p>
          </div>

          <span className="customers-count">
            {customers.length} Customers
          </span>
        </div>

        <div className="customers-toolbar">
          <div className="search-box">
            <FiSearch />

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
                          <FiEdit2 />
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => setDeleteId(customer.id)}
                          title="Delete customer"
                        >
                          <FiTrash2 />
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
          <span>
            Showing {filteredCustomers.length} of {customers.length} customers
          </span>
        </div>

      </div>

      {/* ADD / EDIT MODAL */}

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
                onClick={closeForm}
                type="button"
              >
                <FiX />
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
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="save-button">
                  <FiCheck style={{ marginRight: "7px" }} />

                  {editId !== null ? "Save Changes" : "Add Customer"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* DELETE MODAL */}

      {deleteId !== null && (
        <div className="modal-overlay">

          <div className="delete-modal">

            <div className="delete-icon">
              <FiTrash2 />
            </div>

            <h2>Delete Customer?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedCustomer?.name}</strong>?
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

    </div>
  );
}

export default Customers;