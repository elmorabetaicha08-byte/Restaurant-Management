import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTable,
  updateTable,
  deleteTable
} from "../../redux/tableSlice";
function Tables() {
  const dispatch = useDispatch();
  const tables = useSelector((state) => state.tables.tables);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const emptyForm = {
    number: "",
    capacity: 2,
    status: "Available"
  };
  const [form, setForm] = useState(emptyForm);
  const filteredTables = tables.filter((table) => {
    const matchesSearch = String(table.number).includes(search);
    const matchesStatus =
      filterStatus === "All" || table.status === filterStatus;
    return matchesSearch && matchesStatus;
  });
  const availableCount = tables.filter(
    (table) => table.status === "Available"
  ).length;
  const occupiedCount = tables.filter(
    (table) => table.status === "Occupied"
  ).length;
  const reservedCount = tables.filter(
    (table) => table.status === "Reserved"
  ).length;
  const totalSeats = tables.reduce(
    (total, table) => total + Number(table.capacity),
    0
  );
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "number" || name === "capacity"
          ? Number(value)
          : value
    });
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEditForm = (table) => {
    setForm({
      number: table.number,
      capacity: table.capacity,
      status: table.status
    });

    setEditId(table.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const tableNumber = Number(form.number);

    const numberExists = tables.some(
      (table) =>
        table.number === tableNumber && table.id !== editId
    );

    if (numberExists) {
      alert("This table number already exists.");
      return;
    }

    if (editId !== null) {
      dispatch(
        updateTable({
          ...form,
          number: tableNumber,
          capacity: Number(form.capacity),
          id: editId
        })
      );
    } else {
      dispatch(
        addTable({
          ...form,
          number: tableNumber,
          capacity: Number(form.capacity)
        })
      );
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    dispatch(deleteTable(deleteId));
    setDeleteId(null);
  };

  const changeStatus = (table, newStatus) => {
    dispatch(
      updateTable({
        ...table,
        status: newStatus
      })
    );
  };

  const getStatusClass = (status) => {
    if (status === "Available") return "available";
    if (status === "Occupied") return "occupied";
    return "reserved";
  };

  const getStatusIcon = (status) => {
    if (status === "Available") return "✓";
    if (status === "Occupied") return "●";
    return "◷";
  };

  return (
    <div className="tables-page">

      <div className="tables-header">
        <div>
          <span className="page-label">RESTAURANT MANAGEMENT</span>
          <h1>Tables Management</h1>
          <p>Manage your restaurant tables and their availability.</p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          + Add Table
        </button>
      </div>

      <div className="table-stats">

        <div className="stat-card">
          <div className="stat-icon">▦</div>
          <div>
            <p>Total Tables</p>
            <h2>{tables.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <p>Available</p>
            <h2>{availableCount}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">●</div>
          <div>
            <p>Occupied</p>
            <h2>{occupiedCount}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">◷</div>
          <div>
            <p>Reserved</p>
            <h2>{reservedCount}</h2>
          </div>
        </div>

      </div>

      <div className="capacity-card">
        <div>
          <span>Total Seating Capacity</span>
          <h2>{totalSeats} <small>seats</small></h2>
        </div>

        <div className="capacity-decoration">♧</div>
      </div>

      <div className="tables-content">

        <div className="tables-toolbar">

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search table number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Reserved">Reserved</option>
          </select>

        </div>

        <div className="tables-grid">

          {filteredTables.length > 0 ? (
            filteredTables.map((table) => (
              <div className="table-card" key={table.id}>

                <div className="table-card-top">
                  <span className="table-label">
                    TABLE
                  </span>

                  <span className={`status-badge ${getStatusClass(table.status)}`}>
                    {getStatusIcon(table.status)} {table.status}
                  </span>
                </div>

                <div className="table-illustration">
                  <div className="table-circle">
                    <span>{table.number}</span>
                  </div>
                </div>

                <div className="table-information">
                  <h3>Table {table.number}</h3>
                  <p>♙ {table.capacity} Seats</p>
                </div>

                <div className="table-card-actions">

                  <select
                    className={`status-select ${getStatusClass(table.status)}`}
                    value={table.status}
                    onChange={(e) =>
                      changeStatus(table, e.target.value)
                    }
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Reserved">Reserved</option>
                  </select>

                  <div className="action-buttons">
                    <button
                      className="edit-button"
                      onClick={() => openEditForm(table)}
                      title="Edit table"
                    >
                      ✎
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => setDeleteId(table.id)}
                      title="Delete table"
                    >
                      ♲
                    </button>
                  </div>

                </div>

              </div>
            ))
          ) : (
            <div className="empty-message">
              No tables found.
            </div>
          )}

        </div>

        <div className="tables-footer">
          Showing {filteredTables.length} of {tables.length} tables
        </div>

      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="table-modal">

            <div className="modal-header">
              <div>
                <span className="page-label">TABLE DETAILS</span>
                <h2>{editId !== null ? "Edit Table" : "Add New Table"}</h2>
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
                <label>Table Number</label>
                <input
                  type="number"
                  name="number"
                  min="1"
                  value={form.number}
                  onChange={handleChange}
                  placeholder="Enter table number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Capacity (Number of Seats)</label>
                <select
                  name="capacity"
                  value={form.capacity}
                  onChange={handleChange}
                >
                  <option value="2">2 Seats</option>
                  <option value="4">4 Seats</option>
                  <option value="6">6 Seats</option>
                  <option value="8">8 Seats</option>
                  <option value="10">10 Seats</option>
                  <option value="12">12 Seats</option>
                </select>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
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
                  {editId !== null ? "Save Changes" : "Add Table"}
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

            <h2>Delete Table?</h2>

            <p>
              Are you sure you want to delete this table?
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
        .tables-page {
          min-height: 100vh;
          padding: 30px;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .tables-header {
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

        .tables-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 34px;
          margin: 8px 0;
        }

        .tables-header p {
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

        .table-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 20px;
        }

        .stat-card {
          background: white;
          padding: 20px;
          border: 1px solid #eeeae3;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .stat-icon {
          width: 44px;
          height: 44px;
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

        .stat-icon.purple {
          background: #eee9f8;
          color: #8061b2;
        }

        .stat-card p {
          margin: 0 0 6px;
          color: #858585;
          font-size: 13px;
        }

        .stat-card h2 {
          margin: 0;
          font-size: 25px;
        }

        .capacity-card {
          background: #0f3d3e;
          color: white;
          border-radius: 12px;
          padding: 20px 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 25px;
        }

        .capacity-card span {
          color: #b9d1cb;
          font-size: 13px;
        }

        .capacity-card h2 {
          font-size: 27px;
          margin: 7px 0 0;
        }

        .capacity-card small {
          font-size: 13px;
          font-weight: 400;
          color: #b9d1cb;
        }

        .capacity-decoration {
          font-size: 42px;
          color: #7fb3b8;
        }

        .tables-content {
          background: white;
          padding: 22px;
          border: 1px solid #eeeae3;
          border-radius: 12px;
        }

        .tables-toolbar {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 25px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #faf9f6;
          border: 1px solid #e9e5dd;
          border-radius: 8px;
          padding: 0 13px;
          max-width: 400px;
          flex: 1;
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

        .tables-toolbar select {
          border: 1px solid #e5e1d9;
          background: white;
          padding: 11px;
          border-radius: 7px;
          outline: none;
        }

        .tables-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .table-card {
          border: 1px solid #eeeae3;
          border-radius: 12px;
          padding: 18px;
          transition: 0.2s;
          background: #fff;
        }

        .table-card:hover {
          border-color: #7fb3b8;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(15,61,62,0.07);
        }

        .table-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .table-label {
          font-size: 10px;
          letter-spacing: 1.5px;
          color: #999;
          font-weight: 700;
        }

        .status-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 7px 10px;
          border-radius: 20px;
        }

        .available {
          background: #e5f4e9;
          color: #25834a;
        }

        .occupied {
          background: #fff1df;
          color: #b87618;
        }

        .reserved {
          background: #eee9f8;
          color: #8061b2;
        }

        .table-illustration {
          display: flex;
          justify-content: center;
          padding: 22px 0;
        }

        .table-circle {
          width: 90px;
          height: 90px;
          border: 7px solid #e8dfd1;
          border-radius: 50%;
          background: #f7f3eb;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 7px #f9f7f3;
        }

        .table-circle span {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          color: #0f3d3e;
          font-weight: 700;
        }

        .table-information {
          text-align: center;
        }

        .table-information h3 {
          font-family: 'Playfair Display', serif;
          margin: 0 0 7px;
          font-size: 19px;
        }

        .table-information p {
          color: #858585;
          font-size: 12px;
          margin: 0;
        }

        .table-card-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #f0ede7;
        }

        .status-select {
          border: none;
          border-radius: 20px;
          padding: 8px 10px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          outline: none;
          max-width: 125px;
        }

        .action-buttons {
          display: flex;
          gap: 7px;
        }

        .edit-button, .delete-button {
          width: 31px;
          height: 31px;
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

        .tables-footer {
          margin-top: 20px;
          color: #888;
          font-size: 12px;
        }

        .empty-message {
          grid-column: 1 / -1;
          text-align: center;
          color: #888;
          padding: 40px;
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

        .table-modal, .delete-modal {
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

        .form-group input, .form-group select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5e1d9;
          border-radius: 7px;
          outline: none;
          background: white;
          font-family: inherit;
        }

        .form-group input:focus, .form-group select:focus {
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

        @media (max-width: 1000px) {
          .tables-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .table-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .tables-page {
            padding: 18px;
          }

          .tables-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .tables-header h1 {
            font-size: 27px;
          }

          .tables-toolbar {
            flex-direction: column;
          }

          .search-box {
            max-width: none;
          }

          .tables-grid {
            grid-template-columns: 1fr;
          }

          .table-stats {
            gap: 10px;
          }

          .stat-card {
            padding: 14px;
          }
        }
      `}</style>

    </div>
  );
}

export default Tables;