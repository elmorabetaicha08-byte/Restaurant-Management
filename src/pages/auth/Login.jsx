
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { login } from "../../redux/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    setError("");

    const result = dispatch(login({ email, password }));

    if (result?.error) {
      setError(result.error.message || "Incorrect email or password.");
      return;
    }

    navigate("/");
  };

  return (
    <>
      <style>{`
        .auth-login{min-height:100vh;display:grid;grid-template-columns:1.1fr 1fr;background:#f7f5f0}
        .auth-login-visual{background:linear-gradient(#102e2670,#102e26b8),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400') center/cover;display:flex;align-items:flex-end;padding:55px;color:white}
        .auth-login-visual h1{font:48px Georgia;max-width:480px;line-height:1.15;margin:0 0 15px}
        .auth-login-visual p{font-size:14px;line-height:1.8;color:#eee5d8;max-width:430px}
        .auth-login-content{display:grid;place-items:center;padding:30px}
        .auth-login-form{width:100%;max-width:410px}
        .auth-login-brand{font:29px Georgia;color:#173f35;margin-bottom:45px}
        .auth-login-brand span{color:#b18a50}
        .auth-login-form h2{font:34px Georgia;color:#173f35;margin:0 0 10px}
        .auth-login-sub{color:#89877e;font-size:13px;margin-bottom:30px}
        .auth-login-label{display:block;font-size:12px;color:#536057;margin:18px 0 8px}
        .auth-login-input{display:flex;align-items:center;gap:11px;background:#fffdf9;border:1px solid #e6dfd4;border-radius:9px;padding:0 13px}
        .auth-login-input svg{color:#a28b66}
        .auth-login-input input{border:0;outline:0;background:transparent;width:100%;padding:14px 0;font-size:13px}
        .auth-login-forgot{text-align:right;margin-top:12px}
        .auth-login-forgot a{color:#9b7947;text-decoration:none;font-size:12px}
        .auth-login-button{width:100%;padding:15px;background:#173f35;color:white;border:0;border-radius:9px;margin-top:25px;cursor:pointer;font-size:13px}
        .auth-login-button:hover{background:#285548}
        .auth-login-register{text-align:center;font-size:12px;color:#85877e;margin-top:25px}
        .auth-login-register a{color:#173f35;font-weight:bold;text-decoration:none}
        .auth-login-error{background:#f8e8e5;color:#b84b42;padding:11px;border-radius:8px;font-size:12px;margin:15px 0}
        @media(max-width:750px){.auth-login{grid-template-columns:1fr}.auth-login-visual{display:none}.auth-login-content{min-height:100vh}.auth-login-brand{margin-bottom:35px}}
      `}</style>

      <div className="auth-login">
        <section className="auth-login-visual">
          <div>
            <h1>Where hospitality meets excellence.</h1>
            <p>Welcome to TapResto. Your restaurant operations, beautifully organized in one place.</p>
          </div>
        </section>

        <main className="auth-login-content">
          <form className="auth-login-form" onSubmit={handleSubmit}>
            <div className="auth-login-brand">Tap<span>Resto.</span></div>
            <h2>Welcome back</h2>
            <p className="auth-login-sub">Sign in to access your restaurant dashboard.</p>

            <label className="auth-login-label">Email address</label>
            <div className="auth-login-input">
              <FiMail />
              <input type="email" required placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <label className="auth-login-label">Password</label>
            <div className="auth-login-input">
              <FiLock />
              <input type="password" required placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
            </div>

            <div className="auth-login-forgot"><Link to="/forgot-password">Forgot password?</Link></div>

            {error && <div className="auth-login-error">{error}</div>}

            <button className="auth-login-button">Sign In <FiArrowRight /></button>

            <p className="auth-login-register">Don't have an account? <Link to="/register">Create account</Link></p>
          </form>
        </main>
      </div>
    </>
  );
}
