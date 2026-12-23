
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <style>{`
        .contact-page{color:#263d32}
        .contact-hero{background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1300") center/cover;padding:55px;border-radius:18px;color:white}
        .contact-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .contact-hero h1{font:45px Georgia;margin:15px 0}
        .contact-layout{display:grid;grid-template-columns:1fr 1fr;gap:25px;margin-top:35px}
        .contact-info,.contact-form{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;padding:28px}
        .contact-info h2,.contact-form h2{font:27px Georgia;color:#173f35}
        .contact-info p{font-size:14px;color:#85877e;line-height:1.8}
        .contact-form label{display:block;font-size:12px;font-weight:bold;margin:14px 0 7px}
        .contact-form input,.contact-form textarea{width:100%;box-sizing:border-box;padding:13px;border:1px solid #e5dfd5;border-radius:8px;font:inherit;font-size:13px}
        .contact-form textarea{min-height:120px;resize:vertical}
        .contact-form button{margin-top:18px;background:#173f35;color:white;border:0;border-radius:8px;padding:14px 22px;cursor:pointer}
        .contact-success{background:#e8f4eb;color:#24613b;padding:12px;border-radius:8px;font-size:13px}
        @media(max-width:700px){.contact-layout{grid-template-columns:1fr}.contact-hero{padding:30px}}
      `}</style>

      <div className="contact-page">
        <section className="contact-hero">
          <span>WE ARE HERE FOR YOU</span>
          <h1>Get in Touch</h1>
          <p>We would love to hear from you.</p>
        </section>

        <div className="contact-layout">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Have a question or need assistance? Contact our team.</p>
            <p><strong>Address:</strong> Tétouan, Morocco</p>
            <p><strong>Email:</strong> contact@tapresto.com</p>
            <p><strong>Phone:</strong> +212 6 00 00 00 00</p>
            <p><strong>Opening Hours:</strong> Every day, 12:00 – 23:00</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>

            {success && (
              <p className="contact-success">
                Thank you! Your message has been recorded.
              </p>
            )}

            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />

            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />

            <label>Subject</label>
            <input name="subject" value={form.subject} onChange={handleChange} required />

            <label>Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} required />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </>
  );
}
