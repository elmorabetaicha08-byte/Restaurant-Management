
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import {
  addReservation,
  updateReservation,
  deleteReservation
} from "../redux/reservationSlice";

export default function Reservations() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const role = user?.role;

  const reservations = useSelector(
    state => state.reservations.reservations || []
  );

  const emptyForm = {
    customer: "",
    customerEmail: "",
    date: "",
    time: "",
    guests: 2,
    table: "",
    status: "Pending"
  };

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const myReservations = reservations.filter(
    r => role !== "client" || r.customerEmail === user?.email
  );

  const filtered = myReservations.filter(r =>
    r.customer?.toLowerCase().includes(search.toLowerCase())
  );

  const openForm = reservation => {
    setEditing(reservation);

    if (reservation) {
      setForm(reservation);
    } else {
      setForm({
        ...emptyForm,
        customer: role === "client" ? user?.name || "" : "",
        customerEmail: role === "client" ? user?.email || "" : ""
      });
    }

    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();

    const data = {
      ...form,
      customerEmail: role === "client" ? user?.email : form.customerEmail
    };

    if (editing) {
      dispatch(updateReservation({ ...data, id: editing.id }));
    } else {
      dispatch(addReservation({ ...data, id: Date.now() }));
    }

    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .res-page{color:#263d32}
        .res-hero{height:210px;border-radius:18px;background:linear-gradient(90deg,#102f29ed,#102f2940),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:25px}
        .res-hero h1{font:40px Georgia;margin:0 0 10px}
        .res-hero p{color:#eee5d8;margin:0}
        .res-top{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:20px;flex-wrap:wrap}
        .res-search{padding:13px 16px;border:1px solid #e6dfd4;border-radius:9px;background:#fffdf9;min-width:240px}
        .res-add{background:#173f35;color:white;border:0;padding:13px 19px;border-radius:9px;cursor:pointer;display:flex;align-items:center;gap:9px}
        .res-card{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;overflow:auto}
        .res-table{width:100%;border-collapse:collapse;min-width:650px}
        .res-table th,.res-table td{text-align:left;padding:16px 18px;border-bottom:1px solid #f0ece5;font-size:13px}
        .res-table th{color:#8d8a80;font-size:10px;letter-spacing:1px}
        .res-status{padding:6px 10px;border-radius:20px;font-size:11px;background:#f5eddd;color:#a47a36}
        .res-status.Confirmed{background:#e7efe7;color:#26734d}
        .res-status.Cancelled{background:#f7e8e5;color:#b84b42}
        .res-actions button{border:0;background:#f3eee5;padding:8px;border-radius:7px;margin-right:5px;cursor:pointer;color:#173f35}
        .res-actions button:last-child{color:#b84b42}
        .res-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .res-form{background:#fffdf9;border-radius:16px;padding:28px;width:100%;max-width:490px;max-height:90vh;overflow:auto}
        .res-form h2{font:26px Georgia;margin-top:0}
        .res-form label{display:block;font-size:12px;margin:14px 0 6px;color:#526057}
        .res-form input,.res-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px;background:white;box-sizing:border-box}
        .res-form input:disabled{background:#f1eee8;color:#777}
        .res-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .res-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:20px;cursor:pointer}
        .res-cancel{width:100%;padding:11px;background:#eee9e0;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
        @media(max-width:600px){.res-hero h1{font-size:29px}.res-hero{height:180px}.res-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="res-page">
        <section className="res-hero">
          <div>
            <h1>{role === "client" ? "My Reservations" : "Reservations"}</h1>
            <p>Manage your restaurant reservations.</p>
          </div>
        </section>

        <div className="res-top">
          <input
            className="res-search"
            placeholder="Search customer..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="res-add" onClick={() => openForm(null)}>
            <FiPlus /> New Reservation
          </button>
        </div>

        <div className="res-card">
          <table className="res-table">
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>TIME</th>
                <th>GUESTS</th>
                <th>TABLE</th>
                <th>STATUS</th>
                {role !== "client" && <th>ACTIONS</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.customer}</strong></td>
                  <td>{r.date}</td>
                  <td>{r.time}</td>
                  <td>{r.guests}</td>
                  <td>{r.table}</td>
                  <td><span className={`res-status ${r.status}`}>{r.status}</span></td>
                  {role !== "client" && (
                    <td className="res-actions">
                      <button onClick={() => openForm(r)}><FiEdit2 /></button>
                      <button onClick={() => dispatch(deleteReservation(r.id))}><FiTrash2 /></button>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={role === "client" ? 6 : 7}>No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div className="res-modal">
            <form className="res-form" onSubmit={save}>
              <h2>{editing ? "Edit Reservation" : "New Reservation"}</h2>

              <label>Customer name</label>
              <input
                required
                disabled={role === "client"}
                value={form.customer}
                onChange={e => setForm({...form, customer:e.target.value})}
              />

              {role !== "client" && (
                <>
                  <label>Customer email</label>
                  <input
                    type="email"
                    required
                    value={form.customerEmail}
                    onChange={e => setForm({...form, customerEmail:e.target.value})}
                  />
                </>
              )}

              <div className="res-grid">
                <div>
                  <label>Date</label>
                  <input type="date" required value={form.date} onChange={e => setForm({...form,date:e.target.value})} />
                </div>
                <div>
                  <label>Time</label>
                  <input type="time" required value={form.time} onChange={e => setForm({...form,time:e.target.value})} />
                </div>
                <div>
                  <label>Guests</label>
                  <input type="number" min="1" required value={form.guests} onChange={e => setForm({...form,guests:Number(e.target.value)})} />
                </div>
                <div>
                  <label>Table</label>
                  <input required value={form.table} onChange={e => setForm({...form,table:e.target.value})} />
                </div>
              </div>

              {role !== "client" && (
                <>
                  <label>Status</label>
                  <select value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Cancelled</option>
                  </select>
                </>
              )}

              <button className="res-submit">Save Reservation</button>
              <button type="button" className="res-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
