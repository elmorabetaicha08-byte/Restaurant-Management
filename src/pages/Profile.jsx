
import { useSelector } from "react-redux";
import { FiUser, FiMail, FiShield, FiPhone } from "react-icons/fi";

export default function Profile() {
  const user = useSelector(state => state.auth.user);

  const name = user?.name || user?.username || "Administrator";
  const email = user?.email || "admin@tapresto.com";
  const role = user?.role || "Administrator";

  return (
    <>
      <style>{`
        .profile-page{color:#263d32}
        .profile-hero{height:220px;border-radius:18px;background:linear-gradient(90deg,#173f35ed,#173f3540),url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:28px}
        .profile-hero h1{font:40px Georgia;margin:0 0 10px}
        .profile-hero p{margin:0;color:#eee5d8}
        .profile-card{background:#fffdf9;border:1px solid #eee8df;border-radius:16px;padding:30px;max-width:750px}
        .profile-cover{height:130px;background:url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000') center/cover;border-radius:12px}
        .profile-avatar{width:90px;height:90px;border-radius:50%;background:#e9ddc8;border:5px solid #fffdf9;display:grid;place-items:center;color:#173f35;font:37px Georgia;margin:-45px 0 15px 25px}
        .profile-name{font:28px Georgia;margin:0 0 6px}
        .profile-role{color:#a17b43;font-size:12px}
        .profile-details{margin-top:28px;border-top:1px solid #eee8df;padding-top:15px}
        .profile-row{display:flex;align-items:center;gap:15px;padding:17px 0;border-bottom:1px solid #f0ece5}
        .profile-icon{width:40px;height:40px;border-radius:10px;background:#edf0e9;color:#173f35;display:grid;place-items:center}
        .profile-row small{display:block;color:#929087;font-size:11px;margin-bottom:5px}
        .profile-row strong{font-size:13px;font-weight:500}
      `}</style>

      <div className="profile-page">
        <section className="profile-hero">
          <div><h1>My Profile</h1><p>Manage your account information.</p></div>
        </section>

        <div className="profile-card">
          <div className="profile-cover"></div>
          <div className="profile-avatar">{name.charAt(0).toUpperCase()}</div>
          <h2 className="profile-name">{name}</h2>
          <span className="profile-role">{role}</span>

          <div className="profile-details">
            <div className="profile-row">
              <div className="profile-icon"><FiUser /></div>
              <div><small>FULL NAME</small><strong>{name}</strong></div>
            </div>
            <div className="profile-row">
              <div className="profile-icon"><FiMail /></div>
              <div><small>EMAIL ADDRESS</small><strong>{email}</strong></div>
            </div>
            <div className="profile-row">
              <div className="profile-icon"><FiShield /></div>
              <div><small>ACCOUNT ROLE</small><strong>{role}</strong></div>
            </div>
            <div className="profile-row">
              <div className="profile-icon"><FiPhone /></div>
              <div><small>PHONE</small><strong>{user?.phone || "Not provided"}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
