import { updateProfile } from "../../redux/authSlice";
import { useDispatch,useSelector } from "react-redux";
import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiShield,
  FiEdit3,
  FiSave,
  FiBriefcase,
  FiCheckCircle
} from "react-icons/fi";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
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
  dispatch(updateProfile(form));
  setMessage("Your profile information has been updated.");
};

  const initial = form.name
    ? form.name.charAt(0).toUpperCase()
    : "E";

  return (
    <>
      <style>{`
        .employee-profile-page {
          color: #243a31;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .employee-profile-cover {
          height: 245px;
          border-radius: 22px;
          background:
            linear-gradient(90deg, rgba(10,31,25,.88), rgba(10,31,25,.25)),
            url('/images/restaurant/interior.png') center/cover;
          padding: 35px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          box-sizing: border-box;
          margin-bottom: 75px;
        }

        .employee-profile-cover span {
          color: #d8bd96;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .employee-profile-cover h1 {
          font-family: Georgia, serif;
          color: white;
          font-size: 38px;
          margin: 0 0 10px;
        }

        .employee-profile-cover p {
          color: #e5e9e5;
          font-size: 14px;
          margin: 0;
        }

        .employee-profile-layout {
          display: grid;
          grid-template-columns: 280px minmax(0, 1fr);
          gap: 22px;
          align-items: start;
          margin-top: -40px;
        }

        .employee-profile-side {
          background: white;
          border: 1px solid #e9e7df;
          border-radius: 20px;
          padding: 27px 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(22,48,37,.04);
        }

        .employee-profile-avatar {
          width: 90px;
          height: 90px;
          border-radius: 24px;
          background: linear-gradient(135deg, #173f35, #2e6f73);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Georgia, serif;
          font-size: 36px;
          margin: 0 auto 17px;
          box-shadow: 0 8px 18px rgba(23,63,53,.18);
        }

        .employee-profile-side h2 {
          font-family: Georgia, serif;
          font-size: 21px;
          color: #173f35;
          margin: 0 0 7px;
          overflow-wrap: anywhere;
        }

        .employee-profile-side > p {
          color: #89958d;
          font-size: 12px;
          margin: 0 0 18px;
          overflow-wrap: anywhere;
        }

        .employee-profile-role {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #edf4ef;
          color: #286046;
          border-radius: 30px;
          padding: 9px 15px;
          font-size: 11px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .employee-profile-divider {
          height: 1px;
          background: #eeeae2;
          margin: 22px 0;
        }

        .employee-profile-side-info {
          display: flex;
          align-items: center;
          gap: 11px;
          text-align: left;
          margin: 15px 0;
          color: #6e7e73;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .employee-profile-side-info svg {
          color: #2e6f73;
          font-size: 17px;
          flex-shrink: 0;
        }

        .employee-profile-form-card {
          background: white;
          border: 1px solid #e9e7df;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(22,48,37,.04);
        }

        .employee-profile-form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 27px;
        }

        .employee-profile-form-header h2 {
          font-family: Georgia, serif;
          color: #173f35;
          font-size: 24px;
          margin: 0 0 7px;
        }

        .employee-profile-form-header p {
          color: #89958d;
          font-size: 12px;
          margin: 0;
        }

        .employee-profile-edit-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          background: #edf4ef;
          color: #286046;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          flex-shrink: 0;
        }

        .employee-profile-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .employee-profile-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .employee-profile-field label {
          color: #52645a;
          font-size: 12px;
          font-weight: 700;
        }

        .employee-profile-input {
          display: flex;
          align-items: center;
          gap: 11px;
          border: 1px solid #e5e6df;
          border-radius: 12px;
          padding: 0 13px;
          background: #fff;
          transition: .2s;
        }

        .employee-profile-input:focus-within {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46,111,115,.08);
        }

        .employee-profile-input svg {
          color: #829188;
          font-size: 17px;
          flex-shrink: 0;
        }

        .employee-profile-input input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          padding: 14px 0;
          color: #263d32;
          font-size: 13px;
        }

        .employee-profile-input input:disabled {
          color: #89958d;
          cursor: not-allowed;
        }

        .employee-profile-input.disabled {
          background: #f5f5f1;
        }

        .employee-profile-save {
          display: flex;
          justify-content: flex-end;
          margin-top: 28px;
        }

        .employee-profile-save button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #173f35;
          color: white;
          border: none;
          border-radius: 11px;
          padding: 13px 22px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .employee-profile-save button:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        .employee-profile-message {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 20px;
          background: #edf6ef;
          border: 1px solid #d5e9d9;
          color: #286046;
          padding: 13px 15px;
          border-radius: 11px;
          font-size: 12px;
        }

        .employee-profile-security {
          margin-top: 20px;
          background: #f0f4f0;
          border-radius: 15px;
          padding: 17px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .employee-profile-security svg {
          color: #2e6f73;
          font-size: 20px;
          flex-shrink: 0;
        }

        .employee-profile-security h3 {
          color: #173f35;
          font-size: 13px;
          margin: 0 0 5px;
        }

        .employee-profile-security p {
          color: #718078;
          font-size: 11px;
          line-height: 1.6;
          margin: 0;
        }

        @media(max-width: 850px) {
          .employee-profile-layout {
            grid-template-columns: 1fr;
          }

          .employee-profile-side {
            max-width: none;
          }
        }

        @media(max-width: 550px) {
          .employee-profile-cover {
            height: 210px;
            padding: 23px;
            margin-bottom: 65px;
          }

          .employee-profile-cover h1 {
            font-size: 29px;
          }

          .employee-profile-form-card {
            padding: 21px;
          }

          .employee-profile-fields {
            grid-template-columns: 1fr;
          }

          .employee-profile-form-header h2 {
            font-size: 21px;
          }

          .employee-profile-save button {
            width: 100%;
          }
        }
      `}</style>

      <div className="employee-profile-page">

        <section className="employee-profile-cover">
          <span>TapResto · Employee Space</span>
          <h1>My Profile</h1>
          <p>Your personal space. Your information. Your journey.</p>
        </section>

        <div className="employee-profile-layout">

          <aside className="employee-profile-side">
            <div className="employee-profile-avatar">
              {initial}
            </div>

            <h2>{form.name || "Employee Name"}</h2>
            <p>{form.email || "employee@tapresto.com"}</p>

            <div className="employee-profile-role">
              <FiBriefcase />
              {form.role}
            </div>

            <div className="employee-profile-divider"></div>

            <div className="employee-profile-side-info">
              <FiUser />
              <span>Employee Account</span>
            </div>

            <div className="employee-profile-side-info">
              <FiMail />
              <span>{form.email || "No email provided"}</span>
            </div>

            <div className="employee-profile-side-info">
              <FiPhone />
              <span>{form.phone || "No phone provided"}</span>
            </div>
          </aside>

          <main>
            <div className="employee-profile-form-card">

              <div className="employee-profile-form-header">
                <div>
                  <h2>Personal Information</h2>
                  <p>Update your account details below.</p>
                </div>

                <div className="employee-profile-edit-icon">
                  <FiEdit3 />
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="employee-profile-fields">

                  <div className="employee-profile-field">
                    <label>FULL NAME</label>
                    <div className="employee-profile-input">
                      <FiUser />
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="employee-profile-field">
                    <label>EMAIL ADDRESS</label>
                    <div className="employee-profile-input">
                      <FiMail />
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="employee-profile-field">
                    <label>PHONE NUMBER</label>
                    <div className="employee-profile-input">
                      <FiPhone />
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div className="employee-profile-field">
                    <label>ACCOUNT ROLE</label>
                    <div className="employee-profile-input disabled">
                      <FiShield />
                      <input
                        value={form.role}
                        disabled
                      />
                    </div>
                  </div>

                </div>

                <div className="employee-profile-save">
                  <button type="submit">
                    <FiSave />
                    Save Changes
                  </button>
                </div>

                {message && (
                  <div className="employee-profile-message">
                    <FiCheckCircle />
                    {message}
                  </div>
                )}
              </form>
            </div>

            <div className="employee-profile-security">
              <FiShield />
              <div>
                <h3>Account Information</h3>
                <p>
                  Your role is managed by the restaurant administration.
                  Contact your manager if you need to change your account access.
                </p>
              </div>
            </div>
          </main>

        </div>
      </div>
    </>
  );
}
