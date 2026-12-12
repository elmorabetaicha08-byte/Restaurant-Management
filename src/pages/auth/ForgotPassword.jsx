
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiArrowLeft, FiCheckCircle } from "react-icons/fi";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <style>{`
        .forgot-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#f7f5f0}
        .forgot-visual{background:linear-gradient(#102e2660,#102e26d9),url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400') center/cover;display:flex;align-items:flex-end;padding:55px;color:white}
        .forgot-visual h1{font:48px Georgia;line-height:1.15;margin:0 0 15px}
        .forgot-visual p{font-size:14px;line-height:1.8;color:#eee5d8;max-width:430px}
        .forgot-content{display:grid;place-items:center;padding:30px}
        .forgot-form{width:100%;max-width:410px}
        .forgot-brand{font:29px Georgia;color:#173f35;margin-bottom:45px}
        .forgot-brand span{color:#b18a50}
        .forgot-form h2{font:34px Georgia;color:#173f35;margin:0 0 12px}
        .forgot-form p{font-size:13px;color:#89877e;line-height:1.8;margin-bottom:27px}
        .forgot-label{display:block;font-size:12px;color:#536057;margin:18px 0 8px}
        .forgot-input{display:flex;align-items:center;gap:11px;background:#fffdf9;border:1px solid #e6dfd4;border-radius:9px;padding:0 13px}
        .forgot-input svg{color:#a28b66}
        .forgot-input input{border:0;outline:0;background:transparent;width:100%;padding:14px 0;font-size:13px}
        .forgot-button{width:100%;padding:15px;background:#173f35;color:white;border:0;border-radius:9px;margin-top:23px;cursor:pointer}
        .forgot-success{background:#e7efe7;color:#26734d;padding:15px;border-radius:9px;font-size:13px;display:flex;align-items:center;gap:10px;margin-top:18px}
        .forgot-back{display:flex;justify-content:center;align-items:center;gap:8px;color:#173f35;text-decoration:none;font-size:12px;margin-top:25px}
        @media(max-width:750px){.forgot-page{grid-template-columns:1fr}.forgot-visual{display:none}.forgot-content{min-height:100vh}}
      `}</style>

      <div className="forgot-page">
        <section className="forgot-visual">
          <div>
            <h1>A fresh start begins here.</h1>
            <p>We are here to help you get back to your TapResto account.</p>
          </div>
        </section>

        <main className="forgot-content">
          <form className="forgot-form" onSubmit={handleSubmit}>
            <div className="forgot-brand">Tap<span>Resto.</span></div>
            <h2>Forgot password?</h2>
            <p>Enter the email address associated with your account. We will help you recover access.</p>

            <label className="forgot-label">Email address</label>
            <div className="forgot-input">
              <FiMail />
              <input type="email" required placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <button className="forgot-button">Continue</button>

            {sent && (
              <div className="forgot-success">
                <FiCheckCircle />
                Request received for {email}. Email recovery is not connected yet.
              </div>
            )}

            <Link className="forgot-back" to="/login"><FiArrowLeft /> Back to Sign In</Link>
          </form>
        </main>
      </div>
    </>
  );
}
