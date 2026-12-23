import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <style>{`
        .client-home{color:#263d32}
        .home-hero{min-height:470px;border-radius:20px;background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1500") center/cover;display:flex;align-items:center;padding:55px;color:white}
        .home-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .home-hero h1{color:#ffffff;font:55px Georgia;max-width:600px;line-height:1.15;margin:18px 0}
        .home-hero p{max-width:470px;color:#eee5d8;line-height:1.8;font-size:14px}
        .home-buttons{display:flex;gap:13px;flex-wrap:wrap;margin-top:25px}
        .home-buttons a{padding:14px 22px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:bold}
        .home-primary{background:#e8d8b9;color:#173f35}
        .home-secondary{border:1px solid white;color:white}
        .home-section{text-align:center;padding:55px 10px}
        .home-section h2{font:34px Georgia;color:#173f35}
        .home-section p{color:#85877e;line-height:1.8;font-size:14px}
        .home-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px;margin-top:30px}
        .home-card{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;padding:25px;text-align:left}
        .home-card h3{font:22px Georgia;color:#173f35}
        .home-card p{font-size:13px}
        .home-card a{color:#c6601f;text-decoration:none;font-size:13px;font-weight:bold}
        @media(max-width:600px){.home-hero{padding:28px;min-height:370px}.home-hero h1{font-size:37px}}
      `}</style>

      <div className="client-home">
        <section className="home-hero">
          <div>
            <span>WELCOME TO TAPRESTO</span>
            <h1>Discover the art of dining.</h1>
            <p>
              Enjoy delicious dishes, reserve your table and experience
              exceptional hospitality with TapResto.
            </p>
            <div className="home-buttons">
              <Link className="home-primary" to="/menu">Explore Menu</Link>
              <Link className="home-secondary" to="/reservations">Book a Table</Link>
            </div>
          </div>
        </section>

        <section className="home-section">
          <h2>An experience made for you</h2>
          <p>Everything you need for a wonderful restaurant experience.</p>

          <div className="home-cards">
            <article className="home-card">
              <h3>Our Menu</h3>
              <p>Discover our selection of delicious dishes.</p>
              <Link to="/menu">Discover dishes →</Link>
            </article>

            <article className="home-card">
              <h3>Reservations</h3>
              <p>Choose your date and reserve your favorite table.</p>
              <Link to="/reservations">Book now →</Link>
            </article>

            <article className="home-card">
              <h3>My Orders</h3>
              <p>Follow your orders and check their status.</p>
              <Link to="/orders">View my orders →</Link>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
