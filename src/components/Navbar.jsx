
import { useSelector } from "react-redux";
import { FiBell, FiSearch } from "react-icons/fi";

export default function Navbar() {
  const user = useSelector(state => state.auth.user);

  const userName = user?.name || user?.username || "Administrator";
  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <>
      <style>{`
        .tap-navbar {
          height: 82px; background: #fffdf9; border-bottom: 1px solid #ebe6dc;
          display: flex; justify-content: space-between; align-items: center;
          padding: 0 38px; position: sticky; top: 0; z-index: 10;
        }
        .tap-nav-heading small { color: #a18f75; font-size: 10px; letter-spacing: 2px; }
        .tap-nav-heading h3 { margin: 5px 0 0; font-family: Georgia, serif; font-size: 20px; color: #263d32; font-weight: 500; }
        .tap-nav-right { display: flex; align-items: center; gap: 23px; }
        .tap-search-icon, .tap-bell { color: #657269; font-size: 19px; }
        .tap-user { display: flex; align-items: center; gap: 11px; }
        .tap-avatar {
          width: 39px; height: 39px; border-radius: 50%; background: #e9ddc8;
          color: #173f35; display: grid; place-items: center; font-weight: 700;
        }
        .tap-user strong { display: block; font-size: 12px; color: #293a31; }
        .tap-user small { display: block; color: #9a968d; font-size: 10px; margin-top: 3px; }
        @media(max-width: 600px) {
          .tap-navbar { padding: 0 16px; height: 70px; }
          .tap-nav-heading h3 { font-size: 17px; }
          .tap-user div:last-child { display: none; }
          .tap-nav-right { gap: 15px; }
        }
      `}</style>

      <header className="tap-navbar">
        <div className="tap-nav-heading">
          <small>WELCOME TO TAPRESTO</small>
          <h3>Restaurant Management</h3>
        </div>

        <div className="tap-nav-right">
          <FiSearch className="tap-search-icon" />
          <FiBell className="tap-bell" />
          <div className="tap-user">
            <div className="tap-avatar">{firstLetter}</div>
            <div>
              <strong>{userName}</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
