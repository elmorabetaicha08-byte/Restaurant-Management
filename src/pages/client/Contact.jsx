import { useState } from "react";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiClock,
  FiSend
} from "react-icons/fi";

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
    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
      <style>{`
        .contact-page {
          color: #263d32;
          padding-bottom: 35px;
        }

        .contact-hero {
          min-height: 300px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          border-radius: 18px;
          background:
            linear-gradient(90deg, #0a1713 5%, #102e26d9 48%, #102e2640),
            url("/images/restaurant/hero.jpeg") center/cover;
          padding: 45px;
        }

        .contact-hero-content {
          max-width: 520px;
          position: relative;
          z-index: 1;
        }

        .contact-label {
          color: #d9bd88;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 4px;
        }

        .contact-hero h1 {
          color: #fff;
          font: 52px Georgia, serif;
          margin: 18px 0 14px;
        }

        .contact-hero p {
          color: #e4e8e2;
          font-size: 14px;
          line-height: 1.9;
          max-width: 430px;
        }

        .contact-main {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 25px;
          margin-top: 30px;
          align-items: stretch;
        }

        .contact-left {
          background: #173f35;
          border-radius: 16px;
          padding: 32px;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .contact-left::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 1px solid #ffffff18;
          border-radius: 50%;
          right: -100px;
          bottom: -100px;
        }

        .contact-left h2 {
          color: white;
          font: 30px Georgia, serif;
          margin: 0 0 12px;
        }

        .contact-left > p {
          color: #d0d9d2;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .contact-item {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          margin: 25px 0;
        }

        .contact-item-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ffffff15;
          border: 1px solid #ffffff20;
          color: #d9bd88;
          border-radius: 11px;
          font-size: 18px;
        }

        .contact-item h3 {
          color: #d9bd88;
          font-size: 12px;
          margin: 2px 0 7px;
          letter-spacing: 1px;
        }

        .contact-item p {
          color: #f1f2ed;
          font-size: 13px;
          margin: 0;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .contact-decoration {
          border-top: 1px solid #ffffff25;
          padding-top: 22px;
          margin-top: 30px;
          color: #d9bd88;
          font: italic 17px Georgia, serif;
        }

        .contact-form-box {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
          padding: 32px;
        }

        .contact-form-heading {
          margin-bottom: 25px;
        }

        .contact-form-heading span {
          color: #c6601f;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .contact-form-heading h2 {
          color: #173f35;
          font: 30px Georgia, serif;
          margin: 10px 0;
        }

        .contact-form-heading p {
          color: #85877e;
          font-size: 13px;
          line-height: 1.7;
        }

        .contact-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .contact-field.full {
          grid-column: 1 / -1;
        }

        .contact-field label {
          color: #354b3f;
          font-size: 12px;
          font-weight: 700;
        }

        .contact-field input,
        .contact-field textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #e7e1d7;
          border-radius: 9px;
          padding: 14px;
          background: #faf8f3;
          color: #173f35;
          font: 13px Arial, sans-serif;
          outline: none;
          transition: .25s;
        }

        .contact-field input:focus,
        .contact-field textarea:focus {
          border-color: #2e6f73;
          background: white;
          box-shadow: 0 0 0 3px #2e6f7312;
        }

        .contact-field textarea {
          min-height: 130px;
          resize: vertical;
        }

        .contact-submit {
          grid-column: 1 / -1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 5px;
        }

        .contact-submit button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #173f35;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 14px 22px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: .25s;
        }

        .contact-submit button:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        .contact-submit small {
          color: #99968c;
          font-size: 11px;
        }

        .contact-success {
          background: #e8f4eb;
          color: #24613b;
          border: 1px solid #cde5d2;
          border-radius: 8px;
          padding: 13px;
          font-size: 13px;
          margin-bottom: 18px;
          grid-column: 1 / -1;
        }

        .contact-bottom {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 25px;
        }

        .contact-bottom-card {
          background: #f4efe6;
          border-radius: 13px;
          padding: 23px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .contact-bottom-card svg {
          color: #c6601f;
          font-size: 25px;
          flex-shrink: 0;
        }

        .contact-bottom-card h3 {
          color: #173f35;
          font: 18px Georgia, serif;
          margin: 0 0 6px;
        }

        .contact-bottom-card p {
          color: #85877e;
          font-size: 12px;
          margin: 0;
        }

        @media(max-width: 900px) {
          .contact-main {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 600px) {
          .contact-hero {
            padding: 30px 22px;
            min-height: 250px;
          }

          .contact-hero h1 {
            font-size: 38px;
          }

          .contact-left,
          .contact-form-box {
            padding: 23px;
          }

          .contact-form {
            grid-template-columns: 1fr;
          }

          .contact-field.full,
          .contact-submit {
            grid-column: auto;
          }

          .contact-bottom {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="contact-page">

        <section className="contact-hero">
          <div className="contact-hero-content">
            <span className="contact-label">
              TAPRESTO · WE WOULD LOVE TO HEAR FROM YOU
            </span>

            <h1>Let's Start a Conversation</h1>

            <p>
              Whether you have a question, a suggestion or simply want
              to share your experience, our team is always happy to help.
            </p>
          </div>
        </section>

        <div className="contact-main">

          <section className="contact-left">
            <h2>Get in Touch</h2>

            <p>
              We believe every great dining experience begins with
              excellent hospitality. Reach out to us anytime.
            </p>

            <div className="contact-item">
              <div className="contact-item-icon">
                <FiMapPin />
              </div>
              <div>
                <h3>OUR LOCATION</h3>
                <p>Tétouan, Morocco</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <FiMail />
              </div>
              <div>
                <h3>EMAIL ADDRESS</h3>
                <p>contact@tapresto.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <FiPhone />
              </div>
              <div>
                <h3>PHONE NUMBER</h3>
                <p>+212 6 00 00 00 00</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <FiClock />
              </div>
              <div>
                <h3>OPENING HOURS</h3>
                <p>Every day</p>
                <p>12:00 – 23:00</p>
              </div>
            </div>

            <div className="contact-decoration">
              "Hospitality, in every detail."
            </div>
          </section>

          <section className="contact-form-box">
            <div className="contact-form-heading">
              <span>CONTACT FORM</span>
              <h2>Send Us a Message</h2>
              <p>
                Fill in the form below and let us know how we can assist you.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              {success && (
                <div className="contact-success">
                  Thank you! Your message has been recorded successfully.
                </div>
              )}

              <div className="contact-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help you?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field full">
                <label>Your Message</label>
                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-submit">
                <small>We appreciate your feedback.</small>

                <button type="submit">
                  Send Message <FiSend />
                </button>
              </div>

            </form>
          </section>
        </div>

        <div className="contact-bottom">
          <div className="contact-bottom-card">
            <FiClock />
            <div>
              <h3>Always Here for You</h3>
              <p>Our team is ready to answer your questions.</p>
            </div>
          </div>

          <div className="contact-bottom-card">
            <FiMail />
            <div>
              <h3>Let's Stay Connected</h3>
              <p>We value every message from our guests.</p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
