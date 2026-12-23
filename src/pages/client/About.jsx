import { Link } from "react-router-dom";
export default function About() {
  return (
    <>
      <style>{`
        .about-page{color:#263d32}
        .about-hero{min-height:390px;border-radius:20px;background:linear-gradient(90deg,#102e26ed,#102e2640),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1500') center/cover;display:flex;align-items:center;padding:55px;color:white}
        .about-hero span{font-size:10px;letter-spacing:3px;color:#d9bd88}
        .about-hero h1{color: #FFFFFF !important;font:52px Georgia;max-width:620px;line-height:1.13;margin:17px 0}
        .about-hero p{max-width:490px;color:#eee5d8;line-height:1.8;font-size:14px}
        .about-section{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;padding:55px 0}
        .about-section img{width:100%;height:320px;object-fit:cover;border-radius:16px}
        .about-section h2{font:34px Georgia;color:#173f35}
        .about-section p{color:#777b71;line-height:1.9;font-size:14px}
        .about-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:17px;margin-bottom:35px}
        .about-feature{background:#fffdf9;padding:24px;border:1px solid #eee8df;border-radius:13px}
        .about-feature strong{font:22px Georgia;color:#173f35}
        .about-feature p{font-size:12px;color:#85877e;line-height:1.7}
        .about-cta{background:#173f35;color:white;padding:35px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
        .about-cta h2{font:27px Georgia;margin:0 0 8px}
        .about-cta p{color:#d5e0d9;font-size:13px;margin:0}
        .about-cta a{background:#e8d8b9;color:#173f35;text-decoration:none;padding:13px 20px;border-radius:8px;font-size:13px;font-weight:bold}
        .about-cta a:hover{background:#d9bd88}
        @media(max-width:700px){.about-hero{padding:28px;min-height:300px}.about-hero h1{font-size:36px}.about-section{grid-template-columns:1fr;padding:35px 0}.about-section img{height:240px}}
      `}</style>

      <div className="about-page">
        <section className="about-hero">
          <div>
            <span>OUR STORY · OUR STANDARD</span>
            <h1>Hospitality, in every detail.</h1>
            <p>
              TapResto brings restaurant management into one elegant digital
              experience, helping teams deliver exceptional service every day.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div>
            <h2>More than management. A better experience.</h2>
            <p>
              We believe that great restaurants are built on attention to
              detail. From the first reservation to the final payment,
              TapResto helps restaurant teams organize their work and focus
              on what matters most: their guests.
            </p>
            <p>
              Our platform brings together reservations, orders, customers,
              employees, inventory and payments in one place.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900"
            alt="Elegant restaurant interior"
          />
        </section>

        <div className="about-features">
          <article className="about-feature">
            <strong>01 · Simplicity</strong>
            <p>Clear tools for everyday restaurant operations.</p>
          </article>

          <article className="about-feature">
            <strong>02 · Elegance</strong>
            <p>A refined interface designed for a pleasant experience.</p>
          </article>

          <article className="about-feature">
            <strong>03 · Efficiency</strong>
            <p>Organized information for better team coordination.</p>
          </article>
        </div>

        <section className="about-cta">
          <div>
            <h2>Welcome to TapResto.</h2>
            <p>Everything your restaurant needs, in one place.</p>
          </div>

          <Link to="/menu">Explore our Menu</Link>
        </section>
      </div>
    </>
  );
}
