import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "../../redux/employeeSlice";

function Employees() {
  const dispatch = useDispatch();

  const employees = useSelector((state) => state.employees.employees);

  const [search, setSearch] = useState("");
  const [filterPosition, setFilterPosition] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const emptyForm = {
    name: "",
    position: "Waitress",
    phone: "",
    email: "",
    salary: ""
  };

  const [form, setForm] = useState(emptyForm);

  const filteredEmployees = employees.filter((employee) => {
    const searchMatch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase()) ||
      employee.phone.includes(search);

    const positionMatch =
      filterPosition === "All" || employee.position === filterPosition;

    return searchMatch && positionMatch;
  });

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary),
    0
  );

  const openAddForm = () => {
    setEditingEmployee(null);
    setForm(emptyForm);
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
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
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

    const emailExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() === form.email.trim().toLowerCase() &&
        employee.id !== editingEmployee?.id
    );

    if (emailExists) {
      alert("Cette adresse email existe déjà !");
      return;
    }

    const employeeData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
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
          padding: 30px;
          min-height: 100vh;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .employees-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .employees-header h1 {
          margin: 0 0 8px;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          color: #0f3d3e;
        }

        .employees-header p {
          margin: 0;
          color: #777;
          font-size: 14px;
        }

        .employee-add-btn {
          background: #0f3d3e;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 13px 19px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.2s;
        }

        .employee-add-btn:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        .employee-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .employee-stat {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .employee-stat span {
          display: block;
          color: #888;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .employee-stat strong {
          font-size: 25px;
          color: #0f3d3e;
        }

        .employee-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .employee-search,
        .employee-filter {
          background: white;
          border: 1px solid #e5ded4;
          border-radius: 9px;
          padding: 12px 14px;
          outline: none;
          font-size: 14px;
        }

        .employee-search {
          flex: 1;
        }

        .employee-search:focus,
        .employee-filter:focus,
        .employee-form input:focus,
        .employee-form select:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46, 111, 115, 0.1);
        }

        .employee-table-container {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          overflow-x: auto;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .employee-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }

        .employee-table th {
          background: #f1eee8;
          color: #52605d;
          font-size: 12px;
          text-align: left;
          padding: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .employee-table td {
          padding: 16px;
          border-bottom: 1px solid #f0ece6;
          font-size: 13px;
        }

        .employee-table tr:last-child td {
          border-bottom: none;
        }

        .employee-name {
          font-weight: 700;
          color: #0f3d3e;
        }

        .employee-position {
          display: inline-block;
          background: #e7f0ed;
          color: #0f3d3e;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }

        .employee-actions {
          display: flex;
          gap: 8px;
        }

        .employee-edit,
        .employee-delete {
          border: none;
          border-radius: 7px;
          padding: 8px 11px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .employee-edit {
          background: #e8f0ef;
          color: #0f3d3e;
        }

        .employee-delete {
          background: #fbe9e6;
          color: #b74332;
        }

        .employee-edit:hover {
          background: #d5e6e2;
        }

        .employee-delete:hover {
          background: #f4d5cf;
        }

        .employee-empty {
          text-align: center;
          padding: 35px;
          color: #888;
        }

        .employee-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 20, 0.55);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .employee-modal {
          background: white;
          width: 100%;
          max-width: 500px;
          border-radius: 15px;
          padding: 28px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .employee-modal h2 {
          margin: 0 0 22px;
          color: #0f3d3e;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
        }

        .employee-form {
          display: grid;
          gap: 14px;
        }

        .employee-form label {
          display: grid;
          gap: 7px;
          font-size: 13px;
          color: #485451;
          font-weight: 600;
        }

        .employee-form input,
        .employee-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5ded4;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .employee-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 10px;
        }

        .employee-cancel,
        .employee-save {
          border: none;
          border-radius: 8px;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: 600;
        }

        .employee-cancel {
          background: #eeeae4;
          color: #444;
        }

        .employee-save {
          background: #0f3d3e;
          color: white;
        }

        .employee-delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .employee-delete-modal p {
          color: #777;
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 700px) {
          .employees-page {
            padding: 18px;
          }

          .employees-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .employee-stats {
            grid-template-columns: 1fr;
          }

          .employee-toolbar {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="employees-header">
        <div>
          <h1>Employees</h1>
          <p>Manage your restaurant team and employee information.</p>
        </div>

        <button className="employee-add-btn" onClick={openAddForm}>
          + Add Employee
        </button>
      </div>

      <div className="employee-stats">
        <div className="employee-stat">
          <span>Total Employees</span>
          <strong>{employees.length}</strong>
        </div>

        <div className="employee-stat">
          <span>Monthly Payroll</span>
          <strong>{totalSalary.toLocaleString("fr-FR")} DH</strong>
        </div>

        <div className="employee-stat">
          <span>Average Salary</span>
          <strong>
            {employees.length
              ? Math.round(totalSalary / employees.length).toLocaleString("fr-FR")
              : 0}{" "}
            DH
          </strong>
        </div>
      </div>

      <div className="employee-toolbar">
        <input
          className="employee-search"
          type="text"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="employee-filter"
          value={filterPosition}
          onChange={(e) => setFilterPosition(e.target.value)}
        >
          <option value="All">All Positions</option>
          <option value="Manager">Manager</option>
          <option value="Waitress">Waitress</option>
          <option value="Chef">Chef</option>
        </select>
      </div>

      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Position</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td className="employee-name">{employee.name}</td>
                  <td>
                    <span className="employee-position">
                      {employee.position}
                    </span>
                  </td>
                  <td>{employee.phone}</td>
                  <td>{employee.email}</td>
                  <td>{Number(employee.salary).toLocaleString("fr-FR")} DH</td>
                  <td>
                    <div className="employee-actions">
                      <button
                        className="employee-edit"
                        onClick={() => openEditForm(employee)}
                      >
                        Edit
                      </button>

                      <button
                        className="employee-delete"
                        onClick={() => setEmployeeToDelete(employee)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="employee-empty">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="employee-overlay">
          <div className="employee-modal">
            <h2>
              {editingEmployee ? "Edit Employee" : "Add New Employee"}
            </h2>

            <form className="employee-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter employee name"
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

              <div className="employee-modal-actions">
                <button
                  type="button"
                  className="employee-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="employee-save">
                  {editingEmployee ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {employeeToDelete && (
        <div className="employee-overlay">
          <div className="employee-modal employee-delete-modal">
            <h2>Delete Employee?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{employeeToDelete.name}</strong>?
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
                className="employee-delete"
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

export default Employees;
