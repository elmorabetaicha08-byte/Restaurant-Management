
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiCheck, FiCalendar, FiClock, FiUsers, FiMapPin, FiArrowRight } from "react-icons/fi";

export default function ReservationConfirmation() {
  const reservations = useSelector((state) => state.reservations.reservations);
  const user = useSelector((state) => state.auth.user);

  const myReservations = reservations.filter(
    (reservation) => reservation.customerEmail === user?.email
  );

  const reservation = myReservations.length
    ? myReservations[myReservations.length - 1]
    : null;

  return (
    <>
      <style>{`
        .confirmation-page {
          min-height: 75vh;
          padding: 45px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #263d32;
        }

        .confirmation-card {
          width: 100%;
          max-width: 760px;
          background: #fffdf9;
          border: 1px solid #e9e2d6;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(23, 63, 53, 0.07);
        }

        .confirmation-top {
          background: #173f35;
          padding: 42px 25px;
          text-align: center;
          color: white;
        }

        .confirmation-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #eadcc8;
          color: #173f35;
          display: grid;
          place-items: center;
          margin: 0 auto 22px;
          font-size: 32px;
        }

        .confirmation-label {
          color: #d9bd88;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 600;
        }

        .confirmation-top h1 {
          font: 38px Georgia, serif;
          margin: 13px 0;
          color: white;
        }

        .confirmation-top p {
          color: #e2e9e4;
          font-size: 14px;
          line-height: 1.8;
          max-width: 440px;
          margin: auto;
        }

        .confirmation-body {
          padding: 35px 40px;
        }

        .confirmation-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .confirmation-heading h2 {
          font: 25px Georgia, serif;
          color: #173f35;
          margin: 0;
        }

        .confirmation-status {
          background: #e5f1e7;
          color: #28633d;
          padding: 8px 13px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 700;
        }

        .confirmation-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .confirmation-item {
          background: #f7f5f0;
          border: 1px solid #eee8df;
          border-radius: 12px;
          padding: 18px;
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .confirmation-item-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: #eadcc8;
          color: #173f35;
          font-size: 18px;
        }

        .confirmation-item small {
          display: block;
          color: #898b82;
          font-size: 11px;
          margin-bottom: 6px;
        }

        .confirmation-item strong {
          color: #173f35;
          font-size: 13px;
        }

        .confirmation-message {
          margin-top: 25px;
          padding: 17px;
          border-left: 3px solid #c6601f;
          background: #faf5ed;
          color: #77776e;
          font-size: 13px;
          line-height: 1.7;
        }

        .confirmation-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 28px;
        }

        .confirmation-actions a {
          flex: 1;
          min-width: 180px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          padding: 14px 18px;
          border-radius: 9px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: .2s;
        }

        .confirmation-primary {
          background: #173f35;
          color: white;
        }

        .confirmation-primary:hover {
          background: #285548;
        }

        .confirmation-secondary {
          background: #eadcc8;
          color: #173f35;
        }

        .confirmation-secondary:hover {
          background: #dfceb3;
        }

        .confirmation-empty {
          text-align: center;
          padding: 35px 15px;
          color: #85877e;
          line-height: 1.8;
        }

        @media(max-width: 600px) {
          .confirmation-body {
            padding: 25px 18px;
          }

          .confirmation-top h1 {
            font-size: 29px;
          }

          .confirmation-details {
            grid-template-columns: 1fr;
          }

          .confirmation-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="confirmation-page">
        <div className="confirmation-card">
          <div className="confirmation-top">
            <div className="confirmation-check">
              <FiCheck />
            </div>
            <span className="confirmation-label">TAPRESTO · RESERVATION</span>
            <h1>Thank You for Choosing Us!</h1>
            <p>Your reservation has been successfully received. We look forward to welcoming you.</p>
          </div>

          <div className="confirmation-body">
            {reservation ? (
              <>
                <div className="confirmation-heading">
                  <h2>Reservation Details</h2>
                  <span className="confirmation-status">{reservation.status}</span>
                </div>

                <div className="confirmation-details">
                  <div className="confirmation-item">
                    <div className="confirmation-item-icon"><FiUsers /></div>
                    <div><small>Customer</small><strong>{reservation.customer}</strong></div>
                  </div>

                  <div className="confirmation-item">
                    <div className="confirmation-item-icon"><FiCalendar /></div>
                    <div><small>Reservation Date</small><strong>{reservation.date}</strong></div>
                  </div>

                  <div className="confirmation-item">
                    <div className="confirmation-item-icon"><FiClock /></div>
                    <div><small>Reservation Time</small><strong>{reservation.time}</strong></div>
                  </div>

                  <div className="confirmation-item">
                    <div className="confirmation-item-icon"><FiUsers /></div>
                    <div><small>Number of Guests</small><strong>{reservation.guests} Guests</strong></div>
                  </div>

                  <div className="confirmation-item">
                    <div className="confirmation-item-icon"><FiMapPin /></div>
                    <div><small>Table</small><strong>{reservation.table}</strong></div>
                  </div>
                </div>

                <div className="confirmation-message">
                  Please arrive a few minutes before your reservation time. Our team will be delighted to welcome you.
                </div>
              </>
            ) : (
              <div className="confirmation-empty">
                <h2>No Reservation Found</h2>
                <p>You don't have any recent reservation information.</p>
              </div>
            )}

            <div className="confirmation-actions">
              <Link to="/reservations" className="confirmation-primary">
                My Reservations <FiArrowRight />
              </Link>
              <Link to="/home" className="confirmation-secondary">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
