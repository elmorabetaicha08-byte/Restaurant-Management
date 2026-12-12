
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { addCustomer, updateCustomer, deleteCustomer } from "../redux/customerSlice";

export default function Customers() {
  const dispatch = useDispatch();
  const customers = useSelector(state => state.customers.customers || []);

  const emptyForm = { name: "", phone: "", email: "", history: "0 commandes" };
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c =>
    `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(search.toLowerCase())
  );

  const openForm = customer => {
    setEditing(customer);
    setForm(customer || emptyForm);
    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();
    if (editing) dispatch(updateCustomer({...form, id:editing.id}));
    else dispatch(addCustomer({...form, id:Date.now()}));
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .cus-page{color:#263d32}
        .cus-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3550),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .cus-hero h1{font:40px Georgia;margin:0 0 10px}
        .cus-hero p{margin:0;color:#eee5d8}
        .cus-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
        .cus-toolbar input{padding:13px;border:1px solid #e6dfd4;border-radius:9px;min-width:240px}
        .cus-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .cus-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}
        .cus-card{background:#fffdf9;border:1px solid #eee8df;border-radius:15px;padding:22px}
        .cus-avatar{width:53px;height:53px;background:#e8dfce;color:#173f35;border-radius:50%;display:grid;place-items:center;font:24px Georgia;margin-bottom:15px}
        .cus-card h3{font:21px Georgia;margin:0 0 6px}
        .cus-card p{font-size:12px;color:#8b8a80;margin:7px 0}
        .cus-history{background:#f2eee5;color:#7b6a4b;padding:8px 11px;border-radius:8px;display:inline-block;font-size:11px;margin-top:9px}
        .cus-actions{display:flex;gap:8px;margin-top:18px}
        .cus-actions button{padding:9px 12px;border:0;border-radius:7px;background:#f0ece3;color:#173f35;cursor:pointer}
        .cus-actions button:last-child{color:#b84b42}
        .cus-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .cus-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:430px}
        .cus-form h2{font:26px Georgia;margin-top:0}
        .cus-form label{display:block;font-size:12px;margin:13px 0 6px}
        .cus-form input{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px}
        .cus-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .cus-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
      `}</style>

      <div className="cus-page">
        <section className="cus-hero">
          <div><h1>Our Customers</h1><p>Build lasting relationships with every guest.</p></div>
        </section>

        <div className="cus-toolbar">
          <input placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="cus-add" onClick={() => openForm(null)}><FiPlus /> Add Customer</button>
        </div>

        <div className="cus-grid">
          {filtered.map(c => (
            <article className="cus-card" key={c.id}>
              <div className="cus-avatar">{c.name?.charAt(0).toUpperCase()}</div>
              <h3>{c.name}</h3>
              <p>{c.email}</p>
              <p>{c.phone}</p>
              <span className="cus-history">{c.history || "0 commandes"}</span>
              <div className="cus-actions">
                <button onClick={() => openForm(c)}><FiEdit2 /> Edit</button>
                <button onClick={() => dispatch(deleteCustomer(c.id))}><FiTrash2 /> Delete</button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>No customers found.</p>}
        </div>

        {showForm && (
          <div className="cus-modal">
            <form className="cus-form" onSubmit={save}>
              <h2>{editing ? "Edit Customer" : "New Customer"}</h2>
              <label>Full name</label>
              <input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} />
              <label>Phone</label>
              <input required value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} />
              <label>Email</label>
              <input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})} />
              <label>Order history</label>
              <input value={form.history} onChange={e => setForm({...form,history:e.target.value})} />
              <button className="cus-submit">Save Customer</button>
              <button type="button" className="cus-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
