import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addReservation,
  updateReservation,
  deleteReservation
} from "../../redux/reservationSlice";

function Reservations() {
  const dispatch = useDispatch();

  const reservations = useSelector(
    (state) => state.reservations.reservations
  );

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const emptyForm = {
    customer: "",
    customerEmail: "",
    date: "",
    time: "",
    guests: 2,
    table: "T1",
    status: "Pending"
  };

  const [form, setForm] = useState(emptyForm);

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.customer.toLowerCase().includes(search.toLowerCase()) ||
      reservation.customerEmail.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || reservation.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "guests" ? Number(value) : value
    });
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEditForm = (reservation) => {
    setForm({ ...reservation });
    setEditId(reservation.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      dispatch(
        updateReservation({
          ...form,
          id: editId
        })
      );
    } else {
      dispatch(
        addReservation({
          ...form,
          id: reservations.length + 1
        })
      );
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    dispatch(deleteReservation(deleteId));
    setDeleteId(null);
  };

  const changeStatus = (reservation, newStatus) => {
    dispatch(
      updateReservation({
        ...reservation,
        status: newStatus
      })
    );
  };

  const getStatusClass = (status) => {
    if (status === "Confirmed") return "confirmed";
    if (status === "Pending") return "pending";
    return "cancelled";
  };

  const confirmedCount = reservations.filter(
    (reservation) => reservation.status === "Confirmed"
  ).length;

  const pendingCount = reservations.filter(
    (reservation) => reservation.status === "Pending"
  ).length;

  const cancelledCount = reservations.filter(
    (reservation) => reservation.status === "Cancelled"
  ).length;

  return (
    <div className="reservations-page">

      <div className="reservations-header">
        <div>
          <span className="page-label">MANAGEMENT</span>
          <h1>Reservations</h1>
          <p>Manage and organize your restaurant reservations.</p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          + Add Reservation
        </button>
      </div>

      <div className="reservation-stats">

        <div className="stat-box">
          <div className="stat-icon">▤</div>
          <div>
            <p>Total Reservations</p>
            <h2>{reservations.length}</h2>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon green">✓</div>
          <div>
            <p>Confirmed</p>
            <h2>{confirmedCount}</h2>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon orange">◷</div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon red">×</div>
          <div>
            <p>Cancelled</p>
            <h2>{cancelledCount}</h2>
          </div>
        </div>

      </div>

      <div className="reservation-content">

        <div className="reservation-toolbar">

          <div className="search-container">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search customer or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        <div className="table-container">
          <table className="reservations-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Date & Time</th>
                <th>Guests</th>
                <th>Table</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredReservations.length > 0 ? (
                filteredReservations.map((reservation) => (
                  <tr key={reservation.id}>

                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {reservation.customer.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{reservation.customer}</strong>
                          <small>{reservation.customerEmail}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong>{reservation.date}</strong>
                      <small className="time-text">{reservation.time}</small>
                    </td>

                    <td>
                      <span className="guests-number">
                        ♙ {reservation.guests}
                      </span>
                    </td>

                    <td>
                      <span className="table-number">
                        {reservation.table}
                      </span>
                    </td>

                    <td>
                      <select
                        className={`status-select ${getStatusClass(
                          reservation.status
                        )}`}
                        value={reservation.status}
                        onChange={(e) =>
                          changeStatus(reservation, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(reservation)}
                          title="Edit"
                        >
                          ✎
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => setDeleteId(reservation.id)}
                          title="Delete"
                        >
                          ♲
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No reservations found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="table-footer">
          Showing {filteredReservations.length} of {reservations.length} reservations
        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="reservation-modal">

            <div className="modal-header">
              <div>
                <span className="page-label">RESERVATION DETAILS</span>
                <h2>
                  {editId !== null ? "Edit Reservation" : "New Reservation"}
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
                <label>Customer Name</label>
                <input
                  type="text"
                  name="customer"
                  value={form.customer}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Customer Email</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={form.customerEmail}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="form-row">

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="form-row">

                <div className="form-group">
                  <label>Number of Guests</label>
                  <input
                    type="number"
                    name="guests"
                    min="1"
                    max="20"
                    value={form.guests}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Table</label>
                  <select
                    name="table"
                    value={form.table}
                    onChange={handleChange}
                  >
                    <option value="T1">Table T1</option>
                    <option value="T2">Table T2</option>
                    <option value="T3">Table T3</option>
                    <option value="T4">Table T4</option>
                    <option value="T5">Table T5</option>
                    <option value="T6">Table T6</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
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
                  {editId !== null ? "Save Changes" : "Add Reservation"}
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

            <h2>Delete Reservation?</h2>

            <p>
              Are you sure you want to delete this reservation?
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
        .reservations-page {
          padding: 30px;
          min-height: 100vh;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .reservations-header {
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

        .reservations-header h1 {
          margin: 8px 0;
          font-family: 'Playfair Display', serif;
          font-size: 34px;
        }

        .reservations-header p {
          color: #858585;
          margin: 0;
          font-size: 14px;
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

        .reservation-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .stat-box {
          background: white;
          padding: 22px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 16px;
          border: 1px solid #eeeae3;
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
          font-size: 23px;
        }

        .stat-icon.green {
          background: #e5f4e9;
          color: #25834a;
        }

        .stat-icon.orange {
          background: #fff1df;
          color: #c67b20;
        }

        .stat-icon.red {
          background: #fce9e7;
          color: #c64e42;
        }

        .stat-box p {
          margin: 0 0 7px;
          color: #858585;
          font-size: 13px;
        }

        .stat-box h2 {
          margin: 0;
          font-size: 25px;
        }

        .reservation-content {
          background: white;
          border-radius: 12px;
          padding: 22px;
          border: 1px solid #eeeae3;
        }

        .reservation-toolbar {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 22px;
        }

        .search-container {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #faf9f6;
          border: 1px solid #e9e5dd;
          border-radius: 8px;
          padding: 0 13px;
          flex: 1;
          max-width: 420px;
        }

        .search-container span {
          font-size: 22px;
          color: #777;
        }

        .search-container input {
          width: 100%;
          border: none;
          outline: none;
          padding: 12px 0;
          background: transparent;
        }

        .reservation-toolbar select,
        .form-group select {
          border: 1px solid #e5e1d9;
          background: white;
          padding: 11px;
          border-radius: 7px;
          outline: none;
        }

        .table-container {
          width: 100%;
          overflow-x: auto;
        }

        .reservations-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }

        .reservations-table th {
          text-align: left;
          padding: 15px 12px;
          color: #898989;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          border-bottom: 1px solid #eeeae3;
        }

        .reservations-table td {
          padding: 17px 12px;
          border-bottom: 1px solid #f1eee8;
          font-size: 13px;
        }

        .customer-info {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .customer-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #e5efed;
          color: #0f3d3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .customer-info strong,
        .reservations-table td strong {
          display: block;
          font-size: 13px;
        }

        .customer-info small,
        .time-text {
          display: block;
          color: #929292;
          font-size: 11px;
          margin-top: 5px;
        }

        .guests-number {
          color: #555;
          font-weight: 600;
        }

        .table-number {
          background: #f2eee6;
          color: #0f3d3e;
          padding: 6px 10px;
          border-radius: 6px;
          font-weight: 700;
        }

        .status-select {
          border: none;
          border-radius: 20px;
          padding: 7px 10px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          outline: none;
        }

        .confirmed {
          background: #e5f4e9;
          color: #25834a;
        }

        .pending {
          background: #fff1df;
          color: #b87618;
        }

        .cancelled {
          background: #fce9e7;
          color: #c64e42;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .edit-button, .delete-button {
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          font-size: 17px;
        }

        .edit-button {
          background: #eaf0ef;
          color: #0f3d3e;
        }

        .delete-button {
          background: #fce9e7;
          color: #c64e42;
        }

        .table-footer {
          color: #888;
          font-size: 12px;
          padding-top: 18px;
        }

        .empty-message {
          text-align: center;
          padding: 35px !important;
          color: #888;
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

        .reservation-modal, .delete-modal {
          background: white;
          border-radius: 14px;
          padding: 28px;
          width: 100%;
          max-width: 550px;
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
          margin-bottom: 17px;
          flex: 1;
        }

        .form-group label {
          font-size: 12px;
          font-weight: 700;
          color: #444;
        }

        .form-group input {
          padding: 12px;
          border: 1px solid #e5e1d9;
          border-radius: 7px;
          outline: none;
          font-family: inherit;
          min-width: 0;
        }

        .form-group input:focus,
        .form-group select:focus {
          border-color: #2e6f73;
        }

        .form-row {
          display: flex;
          gap: 15px;
        }

        .form-group select {
          width: 100%;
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

        @media (max-width: 900px) {
          .reservation-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .reservations-page {
            padding: 18px;
          }

          .reservations-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .reservations-header h1 {
            font-size: 28px;
          }

          .reservation-stats {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .stat-box {
            padding: 14px;
            gap: 10px;
          }

          .stat-box h2 {
            font-size: 20px;
          }

          .reservation-toolbar {
            flex-direction: column;
          }

          .search-container {
            max-width: none;
          }

          .form-row {
            flex-direction: column;
            gap: 0;
          }
        }
      `}</style>

    </div>
  );
}

export default Reservations;
