import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiUsers, FiMapPin, FiArrowRight } from "react-icons/fi";
export default function MyReservations() {
  const reservations = useSelector((state) => state.reservations.reservations);
  const user = useSelector((state) => state.auth.user);
  const myReservations = reservations.filter(
    (reservation) => reservation.customerEmail === user?.email
  );

  return (
    <>
      <style>{`
        .myreservations-page {
          color: #263d32;
          max-width: 1450px;
          margin: auto;
        }

        .myreservations-hero {
          min-height: 260px;
          padding: 45px;
          border-radius: 18px;
          background:
            linear-gradient(90deg, rgba(13,45,36,.95), rgba(13,45,36,.35)),
            url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400") center/cover;
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: white;
        }

        .myreservations-hero span {
          color: #e4c995;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 600;
        }

        .myreservations-hero h1 {
          font: 42px Georgia, serif;
          color: #fffffffa;
          margin: 15px 0 10px;
        }

        .myreservations-hero p {
          color: #f0eee8;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .myreservations-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 35px 0 20px;
          gap: 15px;
        }

        .myreservations-heading h2 {
          font: 27px Georgia, serif;
          color: #173f35;
          margin: 0;
        }

        .myreservations-heading p {
          color: #898b82;
          font-size: 12px;
          margin: 6px 0 0;
        }

        .myreservations-count {
          background: #eadcc8;
          color: #173f35;
          padding: 10px 16px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .myreservation-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .myreservation-card {
          background: #fffdf9;
          border: 1px solid #ebe5da;
          border-radius: 15px;
          overflow: hidden;
          transition: .25s;
        }

        .myreservation-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(23,63,53,.09);
        }

        .myreservation-card-header {
          background: #173f35;
          padding: 19px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .myreservation-card-header small {
          display: block;
          color: #d9bd88;
          font-size: 10px;
          letter-spacing: 1.5px;
          margin-bottom: 6px;
        }

        .myreservation-card-header h3 {
          color: white;
          font: 21px Georgia, serif;
          margin: 0;
        }

        .myreservation-status {
          display: inline-block;
          padding: 7px 11px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .status-confirmed {
          background: #e3f1e5;
          color: #28633d;
        }

        .status-pending {
          background: #fff0d8;
          color: #99631c;
        }

        .status-cancelled {
          background: #f8e4e1;
          color: #a23d32;
        }

        .myreservation-card-body {
          padding: 22px;
        }

        .myreservation-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px 12px;
        }

        .myreservation-info-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .myreservation-info-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #f1e8d9;
          color: #173f35;
          display: grid;
          place-items: center;
          font-size: 16px;
          flex-shrink: 0;
        }

        .myreservation-info-item small {
          display: block;
          color: #99978e;
          font-size: 10px;
          margin-bottom: 5px;
        }

        .myreservation-info-item strong {
          color: #263d32;
          font-size: 12px;
        }

        .myreservation-empty {
          text-align: center;
          padding: 65px 20px;
          background: #fffdf9;
          border: 1px solid #ebe5da;
          border-radius: 16px;
          margin-top: 30px;
        }

        .myreservation-empty-icon {
          width: 65px;
          height: 65px;
          margin: 0 auto 18px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #f1e8d9;
          color: #173f35;
          font-size: 27px;
        }

        .myreservation-empty h2 {
          font: 26px Georgia, serif;
          color: #173f35;
          margin: 0 0 10px;
        }

        .myreservation-empty p {
          color: #898b82;
          font-size: 13px;
          margin-bottom: 23px;
        }

        .myreservation-empty a {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 20px;
          background: #173f35;
          color: white;
          border-radius: 8px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
        }

        @media(max-width: 600px) {
          .myreservations-hero {
            padding: 28px 22px;
            min-height: 220px;
          }

          .myreservations-hero h1 {
            font-size: 32px;
          }

          .myreservations-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .myreservation-info {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="myreservations-page">
        <section className="myreservations-hero">
          <span>YOUR TABLE, YOUR MOMENT</span>
          <h1>My Reservations</h1>
          <p>Every great experience begins with a reservation.<br />Manage and follow your upcoming visits.</p>
        </section>

        <div className="myreservations-heading">
          <div>
            <h2>Your Reservations</h2>
            <p>All your restaurant bookings in one place.</p>
          </div>
          <span className="myreservations-count">
            {myReservations.length} Reservations
          </span>
        </div>

        {myReservations.length === 0 ? (
          <div className="myreservation-empty">
            <div className="myreservation-empty-icon">
              <FiCalendar />
            </div>
            <h2>No Reservations Yet</h2>
            <p>You haven't booked a table yet. Start planning your next dining experience.</p>
            <Link to="/home">
              Back to Home <FiArrowRight />
            </Link>
          </div>
        ) : (
          <div className="myreservation-list">
            {myReservations.map((reservation) => (
              <article className="myreservation-card" key={reservation.id}>
                <div className="myreservation-card-header">
                  <div>
                    <small>BOOKING REFERENCE</small>
                    <h3>Reservation #{reservation.id}</h3>
                  </div>
                  <span className={`myreservation-status ${
                    reservation.status === "Confirmed"
                      ? "status-confirmed"
                      : reservation.status === "Pending"
                      ? "status-pending"
                      : "status-cancelled"
                  }`}>
                    {reservation.status}
                  </span>
                </div>

                <div className="myreservation-card-body">
                  <div className="myreservation-info">
                    <div className="myreservation-info-item">
                      <div className="myreservation-info-icon"><FiCalendar /></div>
                      <div>
                        <small>Reservation Date</small>
                        <strong>{reservation.date}</strong>
                      </div>
                    </div>

                    <div className="myreservation-info-item">
                      <div className="myreservation-info-icon"><FiClock /></div>
                      <div>
                        <small>Reservation Time</small>
                        <strong>{reservation.time}</strong>
                      </div>
                    </div>

                    <div className="myreservation-info-item">
                      <div className="myreservation-info-icon"><FiUsers /></div>
                      <div>
                        <small>Number of Guests</small>
                        <strong>{reservation.guests} Guests</strong>
                      </div>
                    </div>

                    <div className="myreservation-info-item">
                      <div className="myreservation-info-icon"><FiMapPin /></div>
                      <div>
                        <small>Table</small>
                        <strong>{reservation.table}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
