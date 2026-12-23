import { useSelector } from "react-redux";
import { useState } from "react";
export default function Profile() {
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "employee"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Your profile information has been updated.");
  };

  return (
    <>
      <style>{`
        .employee-profile{max-width:750px;color:#263d32}
        .employee-profile h1{font-family:Georgia,serif;font-size:32px;margin:0 0 8px}
        .employee-profile .subtitle{color:#718078;margin-bottom:25px}
        .employee-profile-card{background:white;border:1px solid #e8e4da;border-radius:18px;padding:28px}
        .employee-profile-avatar{width:75px;height:75px;border-radius:50%;background:#164b3b;color:white;display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:bold;margin-bottom:18px}
        .employee-profile-form{display:grid;grid-template-columns:1fr 1fr;gap:18px}
        .employee-profile-field{display:flex;flex-direction:column;gap:8px}
        .employee-profile-field label{font-size:13px;font-weight:600;color:#53645a}
        .employee-profile-field input{padding:13px;border:1px solid #ddd8cc;border-radius:10px;outline:none}
        .employee-profile-field input:focus{border-color:#2e6f73}
        .employee-profile-field input:disabled{background:#f2f0eb;color:#718078}
        .employee-profile-button{margin-top:22px;background:#164b3b;color:white;border:0;padding:13px 22px;border-radius:10px;cursor:pointer}
        .employee-profile-message{margin-top:15px;padding:12px;background:#e8f4ec;color:#27623c;border-radius:9px;font-size:14px}
        @media(max-width:550px){.employee-profile-form{grid-template-columns:1fr}.employee-profile-card{padding:20px}}
      `}</style>

      <div className="employee-profile">
        <h1>My Profile</h1>
        <p className="subtitle">Manage your personal information.</p>

        <div className="employee-profile-card">
          <div className="employee-profile-avatar">
            {form.name ? form.name.charAt(0).toUpperCase() : "E"}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="employee-profile-form">
              <div className="employee-profile-field">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>

              <div className="employee-profile-field">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>

              <div className="employee-profile-field">
                <label>Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} />
              </div>

              <div className="employee-profile-field">
                <label>Role</label>
                <input value={form.role} disabled />
              </div>
            </div>

            <button type="submit" className="employee-profile-button">Save Changes</button>
            {message && <div className="employee-profile-message">{message}</div>}
          </form>
        </div>
      </div>
    </>
  );
}
