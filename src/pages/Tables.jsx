
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { addTable, updateTable, deleteTable } from "../redux/tableSlice";

export default function Tables() {
  const dispatch = useDispatch();
  const tables = useSelector(state => state.tables.tables || []);

  const emptyForm = { number: "", capacity: 2, status: "Available" };
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");

  const filtered = tables.filter(t => filter === "All" || t.status === filter);

  const openForm = table => {
    setEditing(table);
    setForm(table || emptyForm);
    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();
    const data = {...form, capacity:Number(form.capacity)};
    if (editing) dispatch(updateTable({...data,id:editing.id}));
    else dispatch(addTable({...data,id:Date.now()}));
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .tab-page{color:#263d32}
        .tab-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3540),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .tab-hero h1{font:40px Georgia;margin:0 0 10px}
        .tab-hero p{margin:0;color:#eee5d8}
        .tab-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:22px}
        .tab-filters{display:flex;gap:8px;flex-wrap:wrap}
        .tab-filters button{border:1px solid #e5dfd4;background:#fffdf9;padding:10px 15px;border-radius:20px;cursor:pointer;color:#526057}
        .tab-filters button.active{background:#173f35;color:white}
        .tab-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .tab-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:18px}
        .tab-card{background:#fffdf9;border:1px solid #eee8df;border-radius:15px;padding:22px;text-align:center}
        .tab-photo{height:110px;border-radius:11px;background:url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400') center/cover;margin-bottom:17px;display:grid;place-items:center}
        .tab-number{width:56px;height:56px;border-radius:50%;background:#fffdf0e8;display:grid;place-items:center;color:#173f35;font:25px Georgia}
        .tab-card h3{font:23px Georgia;margin:0 0 8px}
        .tab-capacity{font-size:12px;color:#8d8a80;margin-bottom:13px}
        .tab-status{font-size:11px;padding:7px 13px;border-radius:20px;background:#e7efe7;color:#26734d}
        .tab-status.Occupied{background:#f7e8e5;color:#b84b42}
        .tab-status.Reserved{background:#f5eddd;color:#a47a36}
        .tab-actions{display:flex;justify-content:center;gap:8px;margin-top:18px}
        .tab-actions button{border:0;padding:9px 12px;border-radius:7px;background:#f0ece3;color:#173f35;cursor:pointer}
        .tab-actions button:last-child{color:#b84b42}
        .tab-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .tab-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:420px}
        .tab-form h2{font:26px Georgia;margin-top:0}
        .tab-form label{display:block;font-size:12px;margin:13px 0 6px}
        .tab-form input,.tab-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px;background:white}
        .tab-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .tab-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
      `}</style>

      <div className="tab-page">
        <section className="tab-hero">
          <div><h1>Restaurant Tables</h1><p>Make every seat part of a memorable experience.</p></div>
        </section>

        <div className="tab-toolbar">
          <div className="tab-filters">
            {["All", "Available", "Occupied", "Reserved"].map(f => (
              <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <button className="tab-add" onClick={() => openForm(null)}><FiPlus /> Add Table</button>
        </div>

        <div className="tab-grid">
          {filtered.map(t => (
            <article className="tab-card" key={t.id}>
              <div className="tab-photo"><div className="tab-number">{t.number}</div></div>
              <h3>Table {t.number}</h3>
              <p className="tab-capacity">Capacity: {t.capacity} guests</p>
              <span className={`tab-status ${t.status}`}>{t.status}</span>
              <div className="tab-actions">
                <button onClick={() => openForm(t)}><FiEdit2 /> Edit</button>
                <button onClick={() => dispatch(deleteTable(t.id))}><FiTrash2 /> Delete</button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>No tables found.</p>}
        </div>

        {showForm && (
          <div className="tab-modal">
            <form className="tab-form" onSubmit={save}>
              <h2>{editing ? "Edit Table" : "Add Table"}</h2>
              <label>Table number</label>
              <input required value={form.number} onChange={e => setForm({...form,number:e.target.value})} />
              <label>Capacity</label>
              <input type="number" min="1" required value={form.capacity} onChange={e => setForm({...form,capacity:e.target.value})} />
              <label>Status</label>
              <select value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                <option>Available</option><option>Occupied</option><option>Reserved</option>
              </select>
              <button className="tab-submit">Save Table</button>
              <button type="button" className="tab-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
