
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import {
  addPayment,
  updatePayment,
  deletePayment
} from "../redux/paymentSlice";

export default function Payments() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const role = user?.role;

  const payments = useSelector(state => state.payments.payments || []);
  const orders = useSelector(state => state.orders.orders || []);

  const emptyForm = {
    order: "",
    customer: "",
    customerEmail: "",
    amount: "",
    method: "Cash",
    status: "Pending",
    date: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const myPayments = payments.filter(
    p => role !== "client" || p.customerEmail === user?.email
  );

  const filtered = myPayments.filter(p =>
    `${p.customer} ${p.order}`.toLowerCase().includes(search.toLowerCase())
  );

  const paid = myPayments
    .filter(p => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const pending = myPayments
    .filter(p => p.status === "Pending")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const openForm = payment => {
    setEditing(payment);
    setForm(payment || emptyForm);
    setShowForm(true);
  };

  const selectOrder = id => {
    const order = orders.find(o => String(o.number) === String(id));

    setForm({
      ...form,
      order: id,
      customer: order?.customer || form.customer,
      customerEmail: order?.customerEmail || form.customerEmail,
      amount: order?.total || form.amount
    });
  };

  const save = e => {
    e.preventDefault();

    const data = {
      ...form,
      amount: Number(form.amount)
    };

    if (editing) {
      dispatch(updatePayment({ ...data, id: editing.id }));
    } else {
      dispatch(addPayment({ ...data, id: Date.now() }));
    }

    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <>
      <style>{`
        .pay-page{color:#263d32}
        .pay-hero{height:205px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3540),url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:27px}
        .pay-hero h1{font:40px Georgia;margin:0 0 10px}
        .pay-hero p{margin:0;color:#eee5d8}
        .pay-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:23px}
        .pay-stat{padding:22px;background:#fffdf9;border:1px solid #eee8df;border-radius:13px}
        .pay-stat small{color:#8d8a80;font-size:11px}
        .pay-stat h2{font:28px Georgia;color:#173f35;margin:10px 0 0}
        .pay-toolbar{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
        .pay-toolbar input{padding:13px;border:1px solid #e6dfd4;border-radius:9px;min-width:240px}
        .pay-add{padding:13px 18px;background:#173f35;color:white;border:0;border-radius:9px;display:flex;gap:8px;align-items:center;cursor:pointer}
        .pay-card{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;overflow:auto}
        .pay-table{width:100%;min-width:650px;border-collapse:collapse}
        .pay-table th,.pay-table td{padding:17px;text-align:left;border-bottom:1px solid #f0ece5;font-size:13px}
        .pay-table th{font-size:10px;letter-spacing:1px;color:#928e83}
        .pay-status{padding:6px 10px;border-radius:20px;background:#e7efe7;color:#26734d;font-size:11px}
        .pay-status.Pending{background:#f5eddd;color:#a47a36}
        .pay-status.Failed{background:#f7e8e5;color:#b84b42}
        .pay-actions button{border:0;padding:8px;margin-right:5px;border-radius:7px;background:#f1ece3;color:#173f35;cursor:pointer}
        .pay-actions button:last-child{color:#b84b42}
        .pay-modal{position:fixed;inset:0;background:#0008;display:grid;place-items:center;z-index:100;padding:15px}
        .pay-form{background:#fffdf9;padding:28px;border-radius:16px;width:100%;max-width:450px;max-height:90vh;overflow:auto}
        .pay-form h2{font:26px Georgia;margin-top:0}
        .pay-form label{display:block;font-size:12px;margin:13px 0 6px}
        .pay-form input,.pay-form select{width:100%;padding:12px;border:1px solid #e5dfd4;border-radius:8px;background:white;box-sizing:border-box}
        .pay-submit{width:100%;padding:13px;background:#173f35;color:white;border:0;border-radius:8px;margin-top:18px;cursor:pointer}
        .pay-cancel{width:100%;padding:11px;border:0;border-radius:8px;margin-top:8px;cursor:pointer}
      `}</style>

      <div className="pay-page">
        <section className="pay-hero">
          <div>
            <h1>{role === "client" ? "My Payments" : "Payments"}</h1>
            <p>Track your transactions and payment history.</p>
          </div>
        </section>

        <div className="pay-stats">
          <div className="pay-stat">
            <small>TOTAL PAID</small>
            <h2>{paid.toLocaleString()} DH</h2>
          </div>
          <div className="pay-stat">
            <small>PENDING PAYMENTS</small>
            <h2>{pending.toLocaleString()} DH</h2>
          </div>
          <div className="pay-stat">
            <small>TOTAL TRANSACTIONS</small>
            <h2>{myPayments.length}</h2>
          </div>
        </div>

        <div className="pay-toolbar">
          <input
            placeholder="Search payments..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {role !== "client" && (
            <button className="pay-add" onClick={() => openForm(null)}>
              <FiPlus /> Add Payment
            </button>
          )}
        </div>

        <div className="pay-card">
          <table className="pay-table">
            <thead>
              <tr>
                <th>ORDER</th>
                <th>CUSTOMER</th>
                <th>AMOUNT</th>
                <th>METHOD</th>
                <th>DATE</th>
                <th>STATUS</th>
                {role !== "client" && <th>ACTIONS</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>#{p.order}</td>
                  <td>{p.customer}</td>
                  <td><strong>{Number(p.amount || 0).toLocaleString()} DH</strong></td>
                  <td>{p.method}</td>
                  <td>{p.date}</td>
                  <td><span className={`pay-status ${p.status}`}>{p.status}</span></td>

                  {role !== "client" && (
                    <td className="pay-actions">
                      <button onClick={() => openForm(p)}><FiEdit2 /></button>
                      <button onClick={() => dispatch(deletePayment(p.id))}><FiTrash2 /></button>
                    </td>
                  )}
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={role === "client" ? 6 : 7}>No payments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showForm && role !== "client" && (
          <div className="pay-modal">
            <form className="pay-form" onSubmit={save}>
              <h2>{editing ? "Edit Payment" : "New Payment"}</h2>

              <label>Order</label>
              <select value={form.order} onChange={e => selectOrder(e.target.value)}>
                <option value="">Select an order</option>
                {orders.map(o => (
                  <option key={o.id} value={o.number}>
                    {o.number} - {o.customer}
                  </option>
                ))}
              </select>

              <label>Customer</label>
              <input required value={form.customer} onChange={e => setForm({...form,customer:e.target.value})} />

              <label>Customer email</label>
              <input type="email" required value={form.customerEmail} onChange={e => setForm({...form,customerEmail:e.target.value})} />

              <label>Amount (DH)</label>
              <input type="number" min="0" required value={form.amount} onChange={e => setForm({...form,amount:e.target.value})} />

              <label>Payment method</label>
              <select value={form.method} onChange={e => setForm({...form,method:e.target.value})}>
                <option>Cash</option>
                <option>Card</option>
                <option>Bank Transfer</option>
              </select>

              <label>Date</label>
              <input type="date" required value={form.date} onChange={e => setForm({...form,date:e.target.value})} />

              <label>Status</label>
              <select value={form.status} onChange={e => setForm({...form,status:e.target.value})}>
                <option>Pending</option>
                <option>Paid</option>
                <option>Failed</option>
              </select>

              <button className="pay-submit">Save Payment</button>
              <button type="button" className="pay-cancel" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
