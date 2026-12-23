
import { useState } from "react";
import { useSelector } from "react-redux";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <>
      <style>{`
        .profile-page{color:#263d32}
        .profile-hero{padding:40px;border-radius:17px;background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1300") center/cover;color:white}
        .profile-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .profile-hero h1{color:#ffffff;font:42px Georgia}
        .profile-card{max-width:650px;margin:30px auto;background:#fffdf9;border:1px solid #eee8df;border-radius:15px;padding:30px}
        .profile-avatar{width:75px;height:75px;border-radius:50%;background:#173f35;color:#e8d8b9;display:grid;place-items:center;font:30px Georgia;margin-bottom:18px}
        .profile-card h2{font:27px Georgia;color:#173f35}
        .profile-field{margin:16px 0}
        .profile-field label{display:block;font-size:12px;font-weight:bold;margin-bottom:8px}
        .profile-field input{width:100%;box-sizing:border-box;padding:13px;border:1px solid #e5dfd5;border-radius:8px;font-size:13px}
        .profile-card button{background:#173f35;color:white;border:0;border-radius:8px;padding:14px 22px;cursor:pointer}
        .profile-success{background:#e8f4eb;color:#24613b;padding:12px;border-radius:8px;font-size:13px}
      `}</style>

      <div className="profile-page">
        <section className="profile-hero">
          <span>YOUR PERSONAL SPACE</span>
          <h1>My Profile</h1>
          <p>Manage your personal information.</p>
        </section>

        <form className="profile-card" onSubmit={handleSubmit}>
          <div className="profile-avatar">
            {form.name ? form.name.charAt(0).toUpperCase() : "U"}
          </div>

          <h2>Personal Information</h2>

          {success && (
            <p className="profile-success">
              Your changes are displayed in this form.
            </p>
          )}

          <div className="profile-field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>

          <div className="profile-field">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>

          <div className="profile-field">
            <label>Address</label>
            <input name="address" value={form.address} onChange={handleChange} />
          </div>

          <button type="submit">Save Changes</button>
        </form>
      </div>
    </>
  );
}
