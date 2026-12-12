
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { addEmployee, updateEmployee, deleteEmployee } from "../redux/employeeSlice";

const positions = ["Manager", "Waiter", "Waitress", "Chef", "Assistant Chef", "Cashier", "Cleaner"];

export default function Employees() {
  const dispatch = useDispatch();
  const employees = useSelector(state => state.employees.employees || []);

  const emptyForm = { name: "", position: "Waiter", phone: "", email: "", salary: "" };
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = employees.filter(e =>
    `${e.name} ${e.position} ${e.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const openForm = employee => {
    setEditing(employee);
    setForm(employee || emptyForm);
    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();
    const data = {...form, salary:Number(form.salary)};
    if (editing) dispatch(updateEmployee({...data,id:editing.id}));
    else dispatch(addEmployee({...data,id:Date.now()}));
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .emp-page{color:#263d32}
        .emp-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3540),url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .emp-hero h1{font:40px Georgia;margin:0 0 10px}
        .emp-hero p{margin:0;color:#eee5d8}
        .emp-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
        .emp-toolbar input{padding:13px;border:1px solid #e6dfd4;border-radius:9px;min-width:240px}
        .emp-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .emp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}
        .emp-card{background:#fffdf9;border:1px solid #eee8df;border-radius:15px;padding:23px}
        .emp-photo{width:65px;height:65px;border-radius:50%;object-fit:cover;margin-bottom:15px}
        .emp-card h3{font:21px Georgia;margin:0 0 6px}
        .emp-position{font-size:11px;color:#a27d43;background:#f3eddf;padding:6px 10px;border-radius:20px;display:inline-block}
        .emp-card p{font-size:12px;color:#8b8a80;margin:9px 0}
        .emp-salary{font-size:17px;font-weight:bold;color:#173f35;margin-top:15px}
        .emp-actions{display:flex;gap:8px;margin-top:17px}
        .emp-actions button{padding:9px 12px;border:0;border-radius:7px;background:#f0ece3;color:#173f35;cursor:pointer}
        .emp-actions button:last-child{color:#b84b42}
        .emp-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .emp-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:440px;max-height:90vh;overflow:auto}
        .emp-form h2{font:26px Georgia;margin-top:0}
        .emp-form label{display:block;font-size:12px;margin:13px 0 6px}
        .emp-form input,.emp-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px;background:white}
        .emp-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .emp-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
      `}</style>

      <div className="emp-page">
        <section className="emp-hero">
          <div><h1>Our Team</h1><p>Meet the people behind every memorable experience.</p></div>
        </section>

        <div className="emp-toolbar">
          <input placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="emp-add" onClick={() => openForm(null)}><FiPlus /> Add Employee</button>
        </div>

        <div className="emp-grid">
          {filtered.map((e, index) => (
            <article className="emp-card" key={e.id}>
              <img className="emp-photo" src={index % 2 === 0 ? "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150" : "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=150"} alt={e.name} />
              <h3>{e.name}</h3>
              <span className="emp-position">{e.position}</span>
              <p>{e.email}</p>
              <p>{e.phone}</p>
              <div className="emp-salary">{Number(e.salary || 0).toLocaleString()} DH / month</div>
              <div className="emp-actions">
                <button onClick={() => openForm(e)}><FiEdit2 /> Edit</button>
                <button onClick={() => dispatch(deleteEmployee(e.id))}><FiTrash2 /> Delete</button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>No employees found.</p>}
        </div>

        {showForm && (
          <div className="emp-modal">
            <form className="emp-form" onSubmit={save}>
              <h2>{editing ? "Edit Employee" : "New Employee"}</h2>
              <label>Full name</label>
              <input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} />
              <label>Position</label>
              <select value={form.position} onChange={e => setForm({...form,position:e.target.value})}>
                {positions.map(p => <option key={p}>{p}</option>)}
              </select>
              <label>Phone</label>
              <input required value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} />
              <label>Email</label>
              <input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})} />
              <label>Monthly salary (DH)</label>
              <input type="number" min="0" required value={form.salary} onChange={e => setForm({...form,salary:e.target.value})} />
              <button className="emp-submit">Save Employee</button>
              <button type="button" className="emp-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
