
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../redux/authSlice";

export default function Profile() {
  const dispatch = useDispatch();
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
    dispatch(updateProfile(form));
    setSuccess(true);
  };

  return (
    <>
      <style>{`
        .profile-page {
          color: #263d32;
          padding-bottom: 35px;
        }

        .profile-hero {
          min-height: 230px;
          padding: 40px;
          border-radius: 18px;
          background:
            linear-gradient(90deg, #102e26f2, #102e2670),
            url("/images/restaurant/interior.png") center/cover;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .profile-hero span {
          color: #d9bd88;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: bold;
        }

        .profile-hero h1 {
          color: white;
          font: 42px Georgia, serif;
          margin: 14px 0 8px;
        }

        .profile-hero p {
          color: #eee9df;
          font-size: 14px;
          margin: 0;
        }

        .profile-content {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 25px;
          max-width: 1050px;
          margin: 30px auto;
          align-items: start;
        }

        .profile-summary,
        .profile-form {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 5px 20px #173f3508;
        }

        .profile-summary {
          text-align: center;
        }

        .profile-avatar {
          width: 95px;
          height: 95px;
          border-radius: 50%;
          background: #173f35;
          color: #e8d8b9;
          display: grid;
          place-items: center;
          font: 38px Georgia, serif;
          margin: 5px auto 18px;
          border: 5px solid #eadcc8;
        }

        .profile-summary h2 {
          color: #173f35;
          font: 25px Georgia, serif;
          margin: 0 0 8px;
        }

        .profile-email {
          color: #8b918b;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .profile-role {
          display: inline-block;
          margin-top: 15px;
          padding: 7px 16px;
          background: #eaf1ed;
          color: #173f35;
          border-radius: 20px;
          font-size: 11px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .profile-divider {
          height: 1px;
          background: #eee8df;
          margin: 25px 0;
        }

        .profile-note {
          color: #858b84;
          font-size: 12px;
          line-height: 1.7;
        }

        .profile-form h2 {
          color: #173f35;
          font: 27px Georgia, serif;
          margin: 0 0 8px;
        }

        .profile-subtitle {
          color: #92968f;
          font-size: 13px;
          margin-bottom: 25px;
        }

        .profile-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .profile-field {
          margin-bottom: 5px;
        }

        .profile-field label {
          display: block;
          color: #405348;
          font-size: 12px;
          font-weight: bold;
          margin-bottom: 9px;
        }

        .profile-field input {
          width: 100%;
          box-sizing: border-box;
          padding: 14px;
          border: 1px solid #e5dfd5;
          border-radius: 9px;
          background: #fff;
          font-size: 13px;
          color: #263d32;
          outline: none;
          transition: 0.2s;
        }

        .profile-field input:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px #2e6f7315;
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 25px;
        }

        .profile-save {
          background: #173f35;
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 14px 25px;
          font-size: 13px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        .profile-save:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        .profile-success {
          background: #e8f4eb;
          color: #24613b;
          padding: 12px 15px;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 20px;
        }

        @media (max-width: 750px) {
          .profile-content {
            grid-template-columns: 1fr;
          }

          .profile-fields {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .profile-hero {
            padding: 28px;
          }

          .profile-hero h1 {
            font-size: 34px;
          }
        }
      `}</style>

      <div className="profile-page">
        <section className="profile-hero">
          <span>TAPRESTO · PERSONAL SPACE</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and keep your account up to date.</p>
        </section>

        <div className="profile-content">
          <div className="profile-summary">
            <div className="profile-avatar">
              {form.name ? form.name.charAt(0).toUpperCase() : "U"}
            </div>

            <h2>{form.name || "Your Name"}</h2>
            <p className="profile-email">{form.email || "Your email"}</p>

            <span className="profile-role">
              {user?.role || "Client"}
            </span>

            <div className="profile-divider"></div>

            <p className="profile-note">
              Welcome to your personal space at TapResto.
              You can update your contact information at any time.
            </p>
          </div>

          <form className="profile-form" onSubmit={handleSubmit}>
            <h2>Personal Information</h2>
            <p className="profile-subtitle">
              Update your details using the fields below.
            </p>

            {success && (
              <p className="profile-success">
                Your profile has been successfully updated.
              </p>
            )}

            <div className="profile-fields">
              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="profile-field">
                <label>Address</label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                />
              </div>
            </div>

            <div className="profile-actions">
              <button type="submit" className="profile-save">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
