
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { addOrder, updateOrder, deleteOrder } from "../redux/orderSlice";

export default function Orders() {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders.orders || []);
  const dishes = useSelector(state => state.dishes.dishes || []);

  const emptyForm = { number: "", customer: "", dishes: [], quantity: 1, total: 0, date: "", status: "Preparing" };
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = orders.filter(o =>
    `${o.number} ${o.customer}`.toLowerCase().includes(search.toLowerCase())
  );

  const openForm = order => {
    setEditing(order);
    setForm(order ? {...order, dishes: Array.isArray(order.dishes) ? order.dishes : []} : emptyForm);
    setShowForm(true);
  };

  const calculateTotal = selected => {
    return selected.reduce((sum, name) => {
      const dish = dishes.find(d => d.name === name);
      return sum + (Number(dish?.price) || 0);
    }, 0) * Number(form.quantity || 1);
  };

  const save = e => {
    e.preventDefault();
    const data = {...form, total: calculateTotal(form.dishes)};
    if (editing) dispatch(updateOrder({...data, id:editing.id}));
    else dispatch(addOrder({...data, id:Date.now()}));
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .ord-page{color:#263d32}
        .ord-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3550),url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .ord-hero h1{font:40px Georgia;margin:0 0 10px}
        .ord-hero p{margin:0;color:#eee5d8}
        .ord-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
        .ord-toolbar input{padding:13px;border:1px solid #e6dfd4;border-radius:9px;min-width:240px}
        .ord-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .ord-card{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;overflow:auto}
        .ord-table{width:100%;min-width:700px;border-collapse:collapse}
        .ord-table th,.ord-table td{padding:17px;text-align:left;border-bottom:1px solid #f0ece5;font-size:13px}
        .ord-table th{font-size:10px;letter-spacing:1px;color:#928e83}
        .ord-actions button{border:0;padding:8px;margin-right:5px;border-radius:7px;background:#f1ece3;color:#173f35;cursor:pointer}
        .ord-actions button:last-child{color:#b84b42}
        .ord-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .ord-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:480px;max-height:90vh;overflow:auto}
        .ord-form h2{font:26px Georgia;margin-top:0}
        .ord-form label{display:block;font-size:12px;margin:13px 0 6px}
        .ord-form input,.ord-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px}
        .ord-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .ord-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
        .ord-status{background:#f5eddd;color:#a47a36;padding:6px 10px;border-radius:20px;font-size:11px}
      `}</style>

      <div className="ord-page">
        <section className="ord-hero">
          <div><h1>Orders Management</h1><p>Manage every order with care and precision.</p></div>
        </section>

        <div className="ord-toolbar">
          <input placeholder="Search order or customer..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="ord-add" onClick={() => openForm(null)}><FiPlus /> New Order</button>
        </div>

        <div className="ord-card">
          <table className="ord-table">
            <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DISHES</th><th>QUANTITY</th><th>TOTAL</th><th>DATE</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td><strong>#{o.number}</strong></td>
                  <td>{o.customer}</td>
                  <td>{Array.isArray(o.dishes) ? o.dishes.join(", ") : o.dishes}</td>
                  <td>{o.quantity}</td>
                  <td>{Number(o.total || 0).toFixed(2)} DH</td>
                  <td>{o.date}</td>
                  <td><span className="ord-status">{o.status}</span></td>
                  <td className="ord-actions">
                    <button onClick={() => openForm(o)}><FiEdit2 /></button>
                    <button onClick={() => dispatch(deleteOrder(o.id))}><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="8">No orders found.</td></tr>}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div className="ord-modal">
            <form className="ord-form" onSubmit={save}>
              <h2>{editing ? "Edit Order" : "Create Order"}</h2>
              <label>Order number</label>
              <input required value={form.number} onChange={e => setForm({...form,number:e.target.value})} />
              <label>Customer</label>
              <input required value={form.customer} onChange={e => setForm({...form,customer:e.target.value})} />
              <label>Dishes (Ctrl + click for multiple)</label>
              <select multiple value={form.dishes} onChange={e => setForm({...form,dishes:Array.from(e.target.selectedOptions, option => option.value)})}>
                {dishes.map(d => <option key={d.id} value={d.name}>{d.name} - {d.price} DH</option>)}
              </select>
              <label>Quantity</label>
              <input type="number" min="1" value={form.quantity} onChange={e => setForm({...form,quantity:Number(e.target.value)})} />
              <label>Date</label>
              <input type="date" required value={form.date} onChange={e => setForm({...form,date:e.target.value})} />
              <label>Status</label>
              <select value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                <option>Preparing</option><option>Completed</option><option>Cancelled</option>
              </select>
              <p><strong>Total: {calculateTotal(form.dishes).toFixed(2)} DH</strong></p>
              <button className="ord-submit">Save Order</button>
              <button type="button" className="ord-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
