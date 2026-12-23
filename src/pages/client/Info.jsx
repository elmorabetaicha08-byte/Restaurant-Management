
import { Link } from "react-router-dom";

export default function Info() {
  return (
    <>
      <style>{`
        .info-page{color:#263d32}
        .info-hero{padding:50px;border-radius:18px;background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1300") center/cover;color:white}
        .info-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .info-hero h1{font:45px Georgia;margin:15px 0}
        .info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:30px 0}
        .info-card{padding:25px;background:#fffdf9;border:1px solid #eee8df;border-radius:13px}
        .info-card h2{font:23px Georgia;color:#173f35}
        .info-card p{font-size:13px;color:#85877e;line-height:1.8}
        .info-bottom{background:#173f35;color:white;padding:30px;border-radius:14px}
        .info-bottom a{color:#e8d8b9}
      `}</style>

      <div className="info-page">
        <section className="info-hero">
          <span>GOOD TO KNOW</span>
          <h1>Restaurant Information</h1>
          <p>Everything you need to prepare your visit.</p>
        </section>

        <div className="info-grid">
          <article className="info-card">
            <h2>Opening Hours</h2>
            <p>Monday – Sunday</p>
            <p>Lunch: 12:00 – 15:00</p>
            <p>Dinner: 19:00 – 23:00</p>
          </article>

          <article className="info-card">
            <h2>Our Location</h2>
            <p>Tétouan, Morocco</p>
            <p>Contact us for more information about directions.</p>
          </article>

          <article className="info-card">
            <h2>Reservations</h2>
            <p>Book your table in advance for a comfortable visit.</p>
            <Link to="/reservations">Make a reservation →</Link>
          </article>

          <article className="info-card">
            <h2>Payment</h2>
            <p>Payment options depend on the method available at the restaurant.</p>
            <Link to="/payments">View my payments →</Link>
          </article>
        </div>

        <section className="info-bottom">
          <h2>Need more information?</h2>
          <p>Our team will be happy to help you.</p>
          <Link to="/contact">Contact us</Link>
        </section>
      </div>
    </>
  );
}
