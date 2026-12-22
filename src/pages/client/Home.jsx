
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiCalendar, FiCreditCard, FiArrowRight, FiClock } from "react-icons/fi";

const dishImages = {
  "Grilled Salmon": "/images/dishes/Grilled Salmon.jpeg",
  "Caesar Salad": "/images/dishes/Caesar Salad.jpeg",
  "Chocolate Fondant": "/images/dishes/Chocolate Fondant.jpeg"
};

export default function ClientDashboard() {
  const user = useSelector(state => state.auth.user);
  const reservations = useSelector(state => state.reservations.reservations || []);
  const payments = useSelector(state => state.payments.payments || []);
  const dishes = useSelector(state => state.dishes.dishes || []);

  const myReservations = reservations.filter(
    r => r.customerEmail === user?.email
  );

  const myPayments = payments.filter(
    p => p.customerEmail === user?.email
  );

  const availableDishes = dishes.filter(
    dish => dish.available === true || dish.available === "true"
  );

  const recentReservations = [...myReservations]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const recentPayments = [...myPayments].slice(0, 3);

  return (
    <>
      <style>{`
        .client-home{color:#263d32}
        .client-hero{min-height:260px;padding:38px;border-radius:18px;background:linear-gradient(90deg,#102f29ed,#102f2940),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400') center/cover;display:flex;align-items:center;color:white;margin-bottom:25px}
        .client-hero h1{font:42px Georgia;margin:12px 0}
        .client-hero p{color:#eee5d8}
        .client-button{display:inline-flex;align-items:center;gap:9px;background:#d49a62;color:#172c25;text-decoration:none;padding:13px 20px;border-radius:9px;margin-top:12px;font-weight:bold}
        .client-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:15px;margin-bottom:27px}
        .client-stat{background:#fffdf9;border:1px solid #eee8df;border-radius:13px;padding:20px}
        .client-stat small{color:#8d8a80}
        .client-stat h2{font:30px Georgia;margin:10px 0 0;color:#173f35}
        .client-section{margin:28px 0}
        .client-section-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;gap:10px}
        .client-section-title h2{font:25px Georgia;margin:0}
        .client-link{color:#2e6f73;text-decoration:none;font-size:13px}
        .client-list{background:#fffdf9;border:1px solid #eee8df;border-radius:13px;overflow:hidden}
        .client-row{padding:16px 19px;display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #f0ece5}
        .client-row:last-child{border-bottom:0}
        .client-muted{color:#89877e;font-size:12px;margin-top:5px}
        .client-status{font-size:11px;padding:6px 10px;border-radius:20px;background:#f5eddd;color:#a47a36}
        .client-status.Paid,.client-status.Confirmed{background:#e7efe7;color:#26734d}
        .client-dishes{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:17px}
        .client-dish{background:#fffdf9;border:1px solid #eee8df;border-radius:13px;overflow:hidden}
        .client-dish img{width:100%;height:155px;object-fit:cover}
        .client-dish-info{padding:14px}
        .client-dish-info h3{font:19px Georgia;margin:0 0 8px}
        .client-price{color:#b66c36;font-weight:bold}
        .client-empty{padding:22px;text-align:center;color:#89877e;font-size:13px}
        @media(max-width:600px){.client-hero{padding:25px;min-height:220px}.client-hero h1{font-size:30px}.client-row{align-items:flex-start}}
      `}</style>

      <div className="client-home">
        <section className="client-hero">
          <div>
            <span>WELCOME TO TAPRESTO</span>
            <h1>Welcome, {user?.name || "Guest"}!</h1>
            <p>Discover our menu and enjoy a wonderful dining experience.</p>
            <Link to="/reservations" className="client-button">
              <FiCalendar /> Reserve a table
            </Link>
          </div>
        </section>

        <section className="client-stats">
          <div className="client-stat">
            <small>MY RESERVATIONS</small>
            <h2>{myReservations.length}</h2>
          </div>
          <div className="client-stat">
            <small>MY PAYMENTS</small>
            <h2>{myPayments.length}</h2>
          </div>
          <div className="client-stat">
            <small>AVAILABLE DISHES</small>
            <h2>{availableDishes.length}</h2>
          </div>
        </section>

        <section className="client-section">
          <div className="client-section-title">
            <h2>My Reservations</h2>
            <Link to="/reservations" className="client-link">View all <FiArrowRight /></Link>
          </div>

          <div className="client-list">
            {recentReservations.length > 0 ? recentReservations.map(r => (
              <div className="client-row" key={r.id}>
                <div>
                  <strong><FiCalendar /> {r.date}</strong>
                  <div className="client-muted">
                    {r.time} · {r.guests} guests · Table {r.table}
                  </div>
                </div>
                <span className={`client-status ${r.status}`}>{r.status}</span>
              </div>
            )) : <div className="client-empty">You have no reservations yet.</div>}
          </div>
        </section>

        <section className="client-section">
          <div className="client-section-title">
            <h2>My Payments</h2>
            <Link to="/payments" className="client-link">View all <FiArrowRight /></Link>
          </div>

          <div className="client-list">
            {recentPayments.length > 0 ? recentPayments.map(p => (
              <div className="client-row" key={p.id}>
                <div>
                  <strong><FiCreditCard /> Order #{p.order}</strong>
                  <div className="client-muted">
                    {p.date} · {p.method}
                  </div>
                </div>
                <div>
                  <strong>{Number(p.amount || 0).toLocaleString()} DH</strong>
                  <div className="client-muted">{p.status}</div>
                </div>
              </div>
            )) : <div className="client-empty">You have no payments yet.</div>}
          </div>
        </section>

        <section className="client-section">
          <div className="client-section-title">
            <h2>Our Available Dishes</h2>
            <Link to="/dishes" className="client-link">View menu <FiArrowRight /></Link>
          </div>

          <div className="client-dishes">
            {availableDishes.slice(0, 6).map(dish => (
              <article className="client-dish" key={dish.id}>
                <img
                  src={dishImages[dish.name] || dish.image || "/images/dishes/Grilled Salmon.jpeg"}
                  alt={dish.name}
                />
                <div className="client-dish-info">
                  <h3>{dish.name}</h3>
                  <p className="client-muted">{dish.description}</p>
                  <span className="client-price">
                    {Number(dish.price || 0).toLocaleString()} DH
                  </span>
                </div>
              </article>
            ))}
            {availableDishes.length === 0 && (
              <div className="client-empty">No dishes are currently available.</div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
