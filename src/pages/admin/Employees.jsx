
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "../../redux/employeeSlice";
import {
  FiUsers,
  FiUserPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiBriefcase,
  FiDollarSign,
  FiPhone,
  FiMail,
  FiCheckCircle,
  FiAlertCircle
} from "react-icons/fi";

function Employees() {
  const dispatch = useDispatch();

  const employees = useSelector((state) => state.employees.employees);

  const [search, setSearch] = useState("");
  const [filterPosition, setFilterPosition] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    position: "Waitress",
    phone: "",
    email: "",
    salary: ""
  };

  const [form, setForm] = useState(emptyForm);

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const searchMatch =
      (employee.name || "").toLowerCase().includes(searchText) ||
      (employee.email || "").toLowerCase().includes(searchText) ||
      (employee.phone || "").includes(search);

    const positionMatch =
      filterPosition === "All" ||
      employee.position === filterPosition;

    return searchMatch && positionMatch;
  });

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  const averageSalary = employees.length
    ? Math.round(totalSalary / employees.length)
    : 0;

  const openAddForm = () => {
    setEditingEmployee(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (employee) => {
    setEditingEmployee(employee);
    setForm({
      name: employee.name,
      position: employee.position,
      phone: employee.phone,
      email: employee.email,
      salary: employee.salary
    });
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() ===
          form.email.trim().toLowerCase() &&
        employee.id !== editingEmployee?.id
    );

    if (emailExists) {
      setError("This email address already exists.");
      return;
    }

    const employeeData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      salary: Number(form.salary)
    };

    if (editingEmployee) {
      dispatch(
        updateEmployee({
          id: editingEmployee.id,
          ...employeeData
        })
      );
    } else {
      dispatch(addEmployee(employeeData));
    }

    closeForm();
  };

  const handleDelete = () => {
    dispatch(deleteEmployee(employeeToDelete.id));
    setEmployeeToDelete(null);
  };

  return (
    <div className="employees-page">
      <style>{`
        .employees-page {
          min-height: 100vh;
          padding: 32px;
          background: #f5f2eb;
          color: #172b25;
          font-family: 'DM Sans', sans-serif;
        }

        .employees-hero {
          position: relative;
          overflow: hidden;
          min-height: 230px;
          padding: 38px;
          border-radius: 18px;
          margin-bottom: 28px;
          background:
            linear-gradient(90deg, rgba(10,35,29,.96), rgba(15,61,62,.78)),
            url('/images/restaurant/interior.png') center/cover;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          color: white;
          box-shadow: 0 12px 30px rgba(15,61,62,.13);
        }

        .employees-hero::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 1px solid rgba(218,184,120,.25);
          border-radius: 50%;
          right: 16%;
          top: -115px;
        }

        .employees-hero-content {
          position: relative;
          z-index: 1;
        }

        .employees-eyebrow {
          color: #d9b77e;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 13px;
          font-weight: 700;
        }

        .employees-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: 38px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .employees-hero p {
          color: #d4dfd9;
          font-size: 14px;
          margin: 0;
          max-width: 470px;
          line-height: 1.7;
        }

        .employee-add-btn {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          background: #d5b477;
          color: #142c25;
          border: none;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s;
          white-space: nowrap;
        }

        .employee-add-btn:hover {
          background: #e7ca91;
          transform: translateY(-2px);
        }

        .employee-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 27px;
        }

        .employee-stat {
          background: #fff;
          border: 1px solid #e9e2d6;
          border-radius: 13px;
          padding: 23px;
          display: flex;
          align-items: center;
          gap: 17px;
          box-shadow: 0 5px 18px rgba(20,40,32,.035);
        }

        .employee-stat-icon {
          width: 49px;
          height: 49px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf0eb;
          color: #174b3e;
          font-size: 21px;
          flex-shrink: 0;
        }

        .employee-stat:nth-child(2) .employee-stat-icon {
          background: #f6efe0;
          color: #a47b3e;
        }

        .employee-stat:nth-child(3) .employee-stat-icon {
          background: #e8eff0;
          color: #39777a;
        }

        .employee-stat span {
          display: block;
          color: #89918c;
          font-size: 12px;
          margin-bottom: 7px;
        }

        .employee-stat strong {
          display: block;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          font-weight: 600;
        }

        .employee-section {
          background: white;
          border: 1px solid #e9e2d6;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 5px 18px rgba(20,40,32,.035);
        }

        .employee-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .employee-section-heading h2 {
          margin: 0 0 6px;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          font-weight: 600;
        }

        .employee-section-heading p {
          margin: 0;
          color: #929994;
          font-size: 12px;
        }

        .employee-count {
          background: #edf2ed;
          color: #245344;
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .employee-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .employee-search-box {
          flex: 1;
          position: relative;
        }

        .employee-search-box svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #89948e;
        }

        .employee-search,
        .employee-filter {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 14px;
          border: 1px solid #e8e3da;
          border-radius: 8px;
          background: #fff;
          outline: none;
          font-size: 13px;
          color: #253c33;
          font-family: inherit;
        }

        .employee-search {
          padding-left: 42px;
        }

        .employee-search:focus,
        .employee-filter:focus,
        .employee-form input:focus,
        .employee-form select:focus {
          border-color: #477c69;
          box-shadow: 0 0 0 3px rgba(46,111,115,.09);
        }

        .employee-filter {
          max-width: 190px;
          cursor: pointer;
        }

        .employee-table-container {
          overflow-x: auto;
          border: 1px solid #eeeae3;
          border-radius: 10px;
        }

        .employee-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 760px;
        }

        .employee-table th {
          padding: 15px 17px;
          background: #f6f4ef;
          color: #7b8981;
          text-align: left;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .employee-table td {
          padding: 17px;
          border-bottom: 1px solid #f0eee8;
          font-size: 12px;
          color: #66736c;
        }

        .employee-table tbody tr {
          transition: .2s;
        }

        .employee-table tbody tr:hover {
          background: #fbfaf7;
        }

        .employee-table tbody tr:last-child td {
          border-bottom: none;
        }

        .employee-person {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 170px;
        }

        .employee-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #e5ede6;
          color: #174b3e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .employee-person strong {
          display: block;
          color: #1c3d31;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .employee-person small {
          color: #a0a8a2;
          font-size: 10px;
        }

        .employee-position {
          display: inline-block;
          padding: 7px 11px;
          border-radius: 20px;
          background: #edf3ed;
          color: #285c48;
          font-size: 10px;
          font-weight: 700;
        }

        .employee-contact {
          display: flex;
          align-items: center;
          gap: 7px;
          white-space: nowrap;
        }

        .employee-contact svg {
          color: #9caa9f;
          flex-shrink: 0;
        }

        .employee-salary {
          color: #173f35;
          font-weight: 700;
          white-space: nowrap;
        }

        .employee-actions {
          display: flex;
          gap: 7px;
        }

        .employee-action-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          transition: .2s;
        }

        .employee-edit {
          background: #edf2ed;
          color: #285b48;
        }

        .employee-edit:hover {
          background: #dce9dd;
        }

        .employee-delete {
          background: #f9ece8;
          color: #b45c4b;
        }

        .employee-delete:hover {
          background: #f3dcd5;
        }

        .employee-empty {
          text-align: center;
          padding: 45px 15px !important;
          color: #9aa29c !important;
        }

        .employee-empty svg {
          font-size: 27px;
          margin-bottom: 9px;
        }

        .employee-overlay {
          position: fixed;
          inset: 0;
          background: rgba(7,22,18,.72);
          backdrop-filter: blur(5px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .employee-modal {
          background: #fff;
          width: 100%;
          max-width: 510px;
          border-radius: 15px;
          padding: 29px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 70px rgba(0,0,0,.2);
        }

        .employee-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .employee-modal-header span {
          color: #b18c50;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .employee-modal-header h2 {
          margin: 7px 0 0;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          font-weight: 600;
        }

        .employee-close {
          border: none;
          background: #f3f1eb;
          color: #53645a;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .employee-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .employee-form label {
          display: grid;
          gap: 8px;
          color: #56675d;
          font-size: 11px;
          font-weight: 700;
        }

        .employee-form input,
        .employee-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e7e2d9;
          border-radius: 7px;
          outline: none;
          font-size: 12px;
          font-family: inherit;
          background: #fff;
          color: #263d32;
        }

        .employee-form .full-width {
          grid-column: 1 / -1;
        }

        .employee-form-error {
          grid-column: 1 / -1;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #b34e40;
          background: #fff0ed;
          border-radius: 7px;
          padding: 11px;
          font-size: 12px;
        }

        .employee-modal-actions {
          grid-column: 1 / -1;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 9px;
          padding-top: 17px;
          border-top: 1px solid #eeeae3;
        }

        .employee-cancel,
        .employee-save {
          border: none;
          border-radius: 7px;
          padding: 12px 18px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          font-family: inherit;
        }

        .employee-cancel {
          background: #f0eee8;
          color: #526157;
        }

        .employee-save {
          background: #173f35;
          color: white;
        }

        .employee-save:hover {
          background: #28634f;
        }

        .employee-delete-modal {
          max-width: 410px;
          text-align: center;
        }

        .employee-delete-icon {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: #f9ece8;
          color: #b45c4b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          margin: 0 auto 16px;
        }

        .employee-delete-modal h2 {
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          margin: 0 0 10px;
        }

        .employee-delete-modal p {
          color: #829087;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .employee-delete-modal .employee-modal-actions {
          justify-content: center;
        }

        .employee-delete-confirm {
          background: #b45c4b;
          color: white;
        }

        @media (max-width: 850px) {
          .employees-page {
            padding: 20px;
          }

          .employees-hero {
            padding: 28px;
          }

          .employee-stats {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .employees-hero {
            flex-direction: column;
            align-items: flex-start;
          }

          .employees-hero h1 {
            font-size: 30px;
          }

          .employee-stats {
            grid-template-columns: 1fr;
          }

          .employee-toolbar {
            flex-direction: column;
          }

          .employee-filter {
            max-width: none;
          }

          .employee-section {
            padding: 15px;
          }

          .employee-form {
            grid-template-columns: 1fr;
          }

          .employee-form .full-width {
            grid-column: auto;
          }

          .employee-modal {
            padding: 21px;
          }
        }
      `}</style>

      <div className="employees-hero">
        <div className="employees-hero-content">
          <div className="employees-eyebrow">TapResto · Management</div>
          <h1>Our Team</h1>
          <p>
            Manage your people, organize your team and keep track
            of your restaurant's workforce.
          </p>
        </div>

        <button className="employee-add-btn" onClick={openAddForm}>
          <FiUserPlus />
          Add Employee
        </button>
      </div>

      <div className="employee-stats">
        <div className="employee-stat">
          <div className="employee-stat-icon">
            <FiUsers />
          </div>
          <div>
            <span>Total Employees</span>
            <strong>{employees.length}</strong>
          </div>
        </div>

        <div className="employee-stat">
          <div className="employee-stat-icon">
            <FiDollarSign />
          </div>
          <div>
            <span>Monthly Payroll</span>
            <strong>{totalSalary.toLocaleString("fr-FR")} DH</strong>
          </div>
        </div>

        <div className="employee-stat">
          <div className="employee-stat-icon">
            <FiBriefcase />
          </div>
          <div>
            <span>Average Salary</span>
            <strong>{averageSalary.toLocaleString("fr-FR")} DH</strong>
          </div>
        </div>
      </div>

      <div className="employee-section">
        <div className="employee-section-heading">
          <div>
            <h2>Team Directory</h2>
            <p>Employee details and professional information</p>
          </div>
          <span className="employee-count">
            {filteredEmployees.length} Members
          </span>
        </div>

        <div className="employee-toolbar">
          <div className="employee-search-box">
            <FiSearch />
            <input
              className="employee-search"
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="employee-filter"
            value={filterPosition}
            onChange={(e) => setFilterPosition(e.target.value)}
          >
            <option value="All">All Positions</option>
            <option value="Manager">Manager</option>
            <option value="Waitress">Waitress</option>
            <option value="Chef">Chef</option>
            <option value="Waiter">Waiter</option>
            <option value="Cashier">Cashier</option>
          </select>
        </div>

        <div className="employee-table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Position</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Monthly Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="employee-person">
                        <div className="employee-avatar">
                          {employee.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{employee.name}</strong>
                          <small>TapResto Team</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="employee-position">
                        {employee.position}
                      </span>
                    </td>

                    <td>
                      <div className="employee-contact">
                        <FiPhone />
                        {employee.phone}
                      </div>
                    </td>

                    <td>
                      <div className="employee-contact">
                        <FiMail />
                        {employee.email}
                      </div>
                    </td>

                    <td className="employee-salary">
                      {Number(employee.salary).toLocaleString("fr-FR")} DH
                    </td>

                    <td>
                      <div className="employee-actions">
                        <button
                          className="employee-action-btn employee-edit"
                          onClick={() => openEditForm(employee)}
                          title="Edit employee"
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          className="employee-action-btn employee-delete"
                          onClick={() => setEmployeeToDelete(employee)}
                          title="Delete employee"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="employee-empty">
                    <FiUsers />
                    <div>No employees found.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="employee-overlay" onClick={closeForm}>
          <div
            className="employee-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="employee-modal-header">
              <div>
                <span>TapResto · Team</span>
                <h2>
                  {editingEmployee ? "Edit Employee" : "New Employee"}
                </h2>
              </div>

              <button className="employee-close" onClick={closeForm}>
                <FiX />
              </button>
            </div>

            <form className="employee-form" onSubmit={handleSubmit}>
              <label className="full-width">
                Full Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </label>

              <label>
                Position
                <select
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  required
                >
                  <option value="Manager">Manager</option>
                  <option value="Waitress">Waitress</option>
                  <option value="Chef">Chef</option>
                  <option value="Waiter">Waiter</option>
                  <option value="Cashier">Cashier</option>
                </select>
              </label>

              <label>
                Monthly Salary (DH)
                <input
                  type="number"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  min="0"
                  required
                />
              </label>

              <label>
                Phone
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+212 6 ..."
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="employee@tapresto.com"
                  required
                />
              </label>

              {error && (
                <div className="employee-form-error">
                  <FiAlertCircle />
                  {error}
                </div>
              )}

              <div className="employee-modal-actions">
                <button
                  type="button"
                  className="employee-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="employee-save">
                  <FiCheckCircle style={{ marginRight: 6 }} />
                  {editingEmployee ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {employeeToDelete && (
        <div
          className="employee-overlay"
          onClick={() => setEmployeeToDelete(null)}
        >
          <div
            className="employee-modal employee-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="employee-delete-icon">
              <FiTrash2 />
            </div>

            <h2>Remove Employee?</h2>

            <p>
              Are you sure you want to remove{" "}
              <strong>{employeeToDelete.name}</strong> from your team?
              This action cannot be undone.
            </p>

            <div className="employee-modal-actions">
              <button
                className="employee-cancel"
                onClick={() => setEmployeeToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="employee-cancel employee-delete-confirm"
                onClick={handleDelete}
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;
