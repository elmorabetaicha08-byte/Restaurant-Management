
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { addInventory, updateInventory, deleteInventory } from "../redux/inventorySlice";

export default function Inventory() {
  const dispatch = useDispatch();
  const inventory = useSelector(state => state.inventory.inventory || []);

  const emptyForm = { name: "", category: "Food", quantity: 0, unit: "kg", minimum: 5 };
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "Low Stock" && Number(item.quantity) <= Number(item.minimum)) ||
      item.category === filter;
    return matchesSearch && matchesFilter;
  });

  const openForm = item => {
    setEditing(item);
    setForm(item || emptyForm);
    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();
    const data = {
      ...form,
      quantity: Number(form.quantity),
      minimum: Number(form.minimum)
    };

    if (editing) dispatch(updateInventory({ ...data, id: editing.id }));
    else dispatch(addInventory({ ...data, id: Date.now() }));

    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .inv-page{color:#263d32}
        .inv-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3540),url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .inv-hero h1{font:40px Georgia;margin:0 0 10px}
        .inv-hero p{margin:0;color:#eee5d8}
        .inv-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
        .inv-toolbar input{padding:13px;border:1px solid #e6dfd4;border-radius:9px;min-width:220px}
        .inv-filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}
        .inv-filters button{border:1px solid #e5dfd4;background:#fffdf9;color:#526057;padding:9px 14px;border-radius:20px;cursor:pointer}
        .inv-filters button.active{background:#173f35;color:white;border-color:#173f35}
        .inv-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .inv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:17px}
        .inv-card{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;padding:22px}
        .inv-icon{width:45px;height:45px;border-radius:12px;background:#e9eee7;display:grid;place-items:center;font-size:23px;margin-bottom:16px}
        .inv-card h3{font:21px Georgia;margin:0 0 7px}
        .inv-category{font-size:11px;color:#a27d43}
        .inv-quantity{font-size:24px;font-weight:700;color:#173f35;margin:17px 0 5px}
        .inv-card small{color:#8d8a80}
        .inv-low{color:#b84b42!important}
        .inv-actions{display:flex;gap:8px;margin-top:17px}
        .inv-actions button{border:0;padding:9px 12px;border-radius:7px;background:#f0ece3;color:#173f35;cursor:pointer}
        .inv-actions button:last-child{color:#b84b42}
        .inv-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .inv-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:440px}
        .inv-form h2{font:26px Georgia;margin-top:0}
        .inv-form label{display:block;font-size:12px;margin:13px 0 6px}
        .inv-form input,.inv-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px;background:white}
        .inv-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .inv-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
      `}</style>

      <div className="inv-page">
        <section className="inv-hero">
          <div><h1>Inventory Management</h1><p>Keep every ingredient fresh and every detail under control.</p></div>
        </section>

        <div className="inv-toolbar">
          <input placeholder="Search ingredients..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="inv-add" onClick={() => openForm(null)}><FiPlus /> Add Item</button>
        </div>

        <div className="inv-filters">
          {["All", "Food", "Drink", "Cleaning", "Low Stock"].map(f => (
            <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="inv-grid">
          {filtered.map(item => {
            const low = Number(item.quantity) <= Number(item.minimum);
            return (
              <article className="inv-card" key={item.id}>
                <div className="inv-icon">
                  {item.category === "Food" ? "🥬" : item.category === "Drink" ? "🥤" : "🧴"}
                </div>
                <h3>{item.name}</h3>
                <span className="inv-category">{item.category}</span>
                <div className={`inv-quantity ${low ? "inv-low" : ""}`}>{item.quantity} {item.unit}</div>
                <small className={low ? "inv-low" : ""}>
                  {low ? "Low stock alert" : "Stock available"} · Minimum: {item.minimum}
                </small>
                <div className="inv-actions">
                  <button onClick={() => openForm(item)}><FiEdit2 /> Edit</button>
                  <button onClick={() => dispatch(deleteInventory(item.id))}><FiTrash2 /> Delete</button>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && <p>No inventory items found.</p>}
        </div>

        {showForm && (
          <div className="inv-modal">
            <form className="inv-form" onSubmit={save}>
              <h2>{editing ? "Edit Item" : "Add Inventory Item"}</h2>
              <label>Item name</label>
              <input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} />
              <label>Category</label>
              <select value={form.category} onChange={e => setForm({...form,category:e.target.value})}>
                <option>Food</option><option>Drink</option><option>Cleaning</option>
              </select>
              <label>Quantity</label>
              <input type="number" min="0" required value={form.quantity} onChange={e => setForm({...form,quantity:e.target.value})} />
              <label>Unit</label>
              <input required value={form.unit} onChange={e => setForm({...form,unit:e.target.value})} />
              <label>Minimum quantity</label>
              <input type="number" min="0" required value={form.minimum} onChange={e => setForm({...form,minimum:e.target.value})} />
              <button className="inv-submit">Save Item</button>
              <button type="button" className="inv-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
