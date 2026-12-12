
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { register } from "../../redux/authSlice";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = dispatch(register({
      name: form.name,
      email: form.email,
      password: form.password
    }));

    if (result?.error) {
      setError(result.error.message || "Registration failed.");
      return;
    }

    navigate("/login");
  };

  return (
    <>
      <style>{`
        .auth-register{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#f7f5f0}
        .auth-register-visual{background:linear-gradient(#102e2660,#102e26d9),url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400') center/cover;display:flex;align-items:flex-end;padding:55px;color:white}
        .auth-register-visual h1{font:48px Georgia;line-height:1.15;margin:0 0 15px}
        .auth-register-visual p{font-size:14px;line-height:1.8;color:#eee5d8;max-width:430px}
        .auth-register-content{display:grid;place-items:center;padding:30px}
        .auth-register-form{width:100%;max-width:410px}
        .auth-register-brand{font:29px Georgia;color:#173f35;margin-bottom:30px}
        .auth-register-brand span{color:#b18a50}
        .auth-register-form h2{font:34px Georgia;color:#173f35;margin:0 0 10px}
        .auth-register-sub{color:#89877e;font-size:13px;margin-bottom:25px}
        .auth-register-form label{display:block;font-size:12px;color:#536057;margin:13px 0 7px}
        .auth-register-input{display:flex;align-items:center;gap:11px;background:#fffdf9;border:1px solid #e6dfd4;border-radius:9px;padding:0 13px}
        .auth-register-input svg{color:#a28b66}
        .auth-register-input input{border:0;outline:0;background:transparent;width:100%;padding:13px 0;font-size:13px}
        .auth-register-button{width:100%;padding:15px;background:#173f35;color:white;border:0;border-radius:9px;margin-top:22px;cursor:pointer}
        .auth-register-error{background:#f8e8e5;color:#b84b42;padding:11px;border-radius:8px;font-size:12px;margin-top:15px}
        .auth-register-login{text-align:center;font-size:12px;color:#85877e;margin-top:22px}
        .auth-register-login a{color:#173f35;font-weight:bold;text-decoration:none}
        @media(max-width:750px){.auth-register{grid-template-columns:1fr}.auth-register-visual{display:none}.auth-register-content{min-height:100vh}}
      `}</style>

      <div className="auth-register">
        <section className="auth-register-visual">
          <div>
            <h1>Create something exceptional.</h1>
            <p>Join TapResto and discover a more elegant way to manage your restaurant.</p>
          </div>
        </section>

        <main className="auth-register-content">
          <form className="auth-register-form" onSubmit={handleSubmit}>
            <div className="auth-register-brand">Tap<span>Resto.</span></div>
            <h2>Create account</h2>
            <p className="auth-register-sub">Enter your details to get started.</p>

            <label>Full name</label>
            <div className="auth-register-input"><FiUser /><input required placeholder="Your full name" value={form.name} onChange={e => setForm({...form,name:e.target.value})} /></div>

            <label>Email address</label>
            <div className="auth-register-input"><FiMail /><input type="email" required placeholder="name@example.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></div>

            <label>Password</label>
            <div className="auth-register-input"><FiLock /><input type="password" required placeholder="At least 6 characters" value={form.password} onChange={e => setForm({...form,password:e.target.value})} /></div>

            <label>Confirm password</label>
            <div className="auth-register-input"><FiLock /><input type="password" required placeholder="Confirm your password" value={form.confirmPassword} onChange={e => setForm({...form,confirmPassword:e.target.value})} /></div>

            {error && <div className="auth-register-error">{error}</div>}

            <button className="auth-register-button">Create Account</button>

            <p className="auth-register-login">Already have an account? <Link to="/login">Sign in</Link></p>
          </form>
        </main>
      </div>
    </>
  );
}
