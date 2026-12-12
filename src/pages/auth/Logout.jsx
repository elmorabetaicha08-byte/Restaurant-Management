
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/authSlice";

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(logout());
    navigate("/login", { replace: true });
  }, [dispatch, navigate]);

  return (
    <>
      <style>{`
        .logout-page{min-height:100vh;display:grid;place-items:center;background:#f7f5f0;text-align:center;padding:25px}
        .logout-card{background:#fffdf9;border:1px solid #eee8df;border-radius:18px;padding:45px;max-width:400px;width:100%}
        .logout-logo{font:32px Georgia;color:#173f35;margin-bottom:20px}
        .logout-logo span{color:#b18a50}
        .logout-circle{width:65px;height:65px;border-radius:50%;background:#e9eee7;color:#173f35;display:grid;place-items:center;font-size:25px;margin:0 auto 20px}
        .logout-card h2{font:26px Georgia;color:#173f35;margin:0 0 10px}
        .logout-card p{font-size:13px;color:#89877e}
      `}</style>

      <div className="logout-page">
        <div className="logout-card">
          <div className="logout-logo">Tap<span>Resto.</span></div>
          <div className="logout-circle">✓</div>
          <h2>Signing out...</h2>
          <p>You are being redirected to the login page.</p>
        </div>
      </div>
    </>
  );
}
