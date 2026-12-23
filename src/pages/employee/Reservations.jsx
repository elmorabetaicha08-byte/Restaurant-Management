
import { useDispatch, useSelector } from "react-redux";
import { updateReservation } from "../../redux/reservationSlice";
import { useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiSearch,
  FiUser,
  FiUsers,
  FiMapPin
} from "react-icons/fi";

export default function Reservations() {
  const dispatch = useDispatch();

  const reservations = useSelector(
    (state) => state.reservations.reservations
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const totalReservations = reservations.length;

  const pendingReservations = reservations.filter(
    (reservation) => reservation.status === "Pending"
  ).length;

  const confirmedReservations = reservations.filter(
    (reservation) => reservation.status === "Confirmed"
  ).length;

  const cancelledReservations = reservations.filter(
    (reservation) => reservation.status === "Cancelled"
  ).length;

  const filteredReservations = reservations.filter((reservation) => {
    const customer = reservation.customer || "";
    const table = String(reservation.table || "");
    const email = reservation.customerEmail || "";

    const matchesSearch =
      customer.toLowerCase().includes(search.toLowerCase()) ||
      table.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || reservation.status === filter;

    return matchesSearch && matchesFilter;
  });

  const changeStatus = (reservation, status) => {
    dispatch(updateReservation({ ...reservation, status }));
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "pending";
      case "Confirmed":
        return "confirmed";
      case "Cancelled":
        return "cancelled";
      default:
        return "";
    }
  };

  const reservationImage = "/images/restaurant/interior.png";

  const stats = [
    {
      title: "Total Reservations",
      value: totalReservations,
      icon: <FiCalendar />,
      color: "#2E6F73",
      background: "#E6F1EF"
    },
    {
      title: "Pending Reservations",
      value: pendingReservations,
      icon: <FiClock />,
      color: "#C6601F",
      background: "#F9EEE5"
    },
    {
      title: "Confirmed Reservations",
      value: confirmedReservations,
      icon: <FiCheckCircle />,
      color: "#34734B",
      background: "#E8F3EB"
    },
    {
      title: "Cancelled Reservations",
      value: cancelledReservations,
      icon: <FiXCircle />,
      color: "#B94A48",
      background: "#FFF0ED"
    }
  ];

  return (
    <>
      <style>{`
        .employee-reservations {
          color: #263d32;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .employee-reservation-hero {
          min-height: 190px;
          padding: 35px;
          border-radius: 22px;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          background:
            linear-gradient(90deg, rgba(16,46,38,.97), rgba(16,46,38,.72), rgba(16,46,38,.15)),
            url('/images/restaurant/interior.png') center/cover;
          position: relative;
          overflow: hidden;
        }

        .employee-reservation-hero-content {
          position: relative;
          z-index: 1;
        }

        .employee-reservation-eyebrow {
          color: #d5b990;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .employee-reservation-hero h1 {
          font-family: Georgia, serif;
          font-size: 34px;
          color: white;
          margin: 0 0 10px;
        }

        .employee-reservation-hero p {
          color: #e0e9e3;
          font-size: 14px;
          margin: 0;
        }

        .employee-reservation-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }

        .employee-reservation-stat {
          background: white;
          border: 1px solid #eae7df;
          border-radius: 17px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 13px;
          transition: .2s;
        }

        .employee-reservation-stat:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 22px rgba(23,63,53,.06);
        }

        .employee-reservation-stat-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
          flex-shrink: 0;
        }

        .employee-reservation-stat span {
          display: block;
          color: #89958d;
          font-size: 11px;
          line-height: 1.5;
        }

        .employee-reservation-stat h2 {
          color: #173f35;
          font-size: 25px;
          margin: 5px 0 0;
        }

        .employee-reservation-section-title {
          font-family: Georgia, serif;
          font-size: 23px;
          color: #173f35;
          margin: 0 0 17px;
        }

        .employee-reservation-tools {
          display: flex;
          gap: 12px;
          margin-bottom: 22px;
          background: white;
          border: 1px solid #eae7df;
          padding: 15px;
          border-radius: 16px;
        }

        .employee-reservation-search {
          flex: 1;
          min-width: 0;
          position: relative;
        }

        .employee-reservation-search svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #89958d;
          font-size: 17px;
        }

        .employee-reservation-search input,
        .employee-reservation-tools select {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 14px;
          border: 1px solid #e2e1d9;
          border-radius: 10px;
          outline: none;
          background: white;
          color: #263d32;
          font-size: 13px;
        }

        .employee-reservation-search input {
          padding-left: 42px;
        }

        .employee-reservation-search input:focus,
        .employee-reservation-tools select:focus {
          border-color: #2e6f73;
        }

        .employee-reservation-tools select {
          width: 190px;
          cursor: pointer;
        }

        .employee-reservation-card {
          display: grid;
          grid-template-columns: 175px minmax(0, 1fr);
          gap: 20px;
          background: white;
          border: 1px solid #eae7df;
          border-radius: 18px;
          padding: 12px;
          margin-bottom: 15px;
          transition: .2s;
        }

        .employee-reservation-card:hover {
          border-color: #b8ccc0;
          box-shadow: 0 8px 20px rgba(23,63,53,.05);
        }

        .employee-reservation-image {
          width: 100%;
          height: 155px;
          object-fit: cover;
          border-radius: 12px;
          background: #edf0ec;
        }

        .employee-reservation-content {
          min-width: 0;
          padding: 8px 8px 8px 0;
        }

        .employee-reservation-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 15px;
        }

        .employee-reservation-customer {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .employee-reservation-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #e6f1ef;
          color: #173f35;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .employee-reservation-customer h3 {
          margin: 0 0 5px;
          color: #173f35;
          font-family: Georgia, serif;
          font-size: 17px;
        }

        .employee-reservation-customer span {
          font-size: 11px;
          color: #89958d;
          overflow-wrap: anywhere;
        }

        .employee-reservation-details {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 13px;
          padding: 14px 0;
          border-top: 1px solid #f0eee8;
          border-bottom: 1px solid #f0eee8;
        }

        .employee-reservation-detail {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          min-width: 0;
        }

        .employee-reservation-detail svg {
          color: #2e6f73;
          font-size: 17px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .employee-reservation-detail span {
          display: block;
          color: #89958d;
          font-size: 10px;
          margin-bottom: 5px;
        }

        .employee-reservation-detail strong {
          color: #263d32;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .employee-reservation-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding-top: 13px;
        }

        .employee-reservation-status {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .employee-reservation-status label {
          color: #718078;
          font-size: 12px;
        }

        .employee-reservation-status select {
          padding: 9px 11px;
          border: 1px solid #e2e1d9;
          border-radius: 9px;
          background: white;
          color: #263d32;
          font-size: 12px;
          cursor: pointer;
          outline: none;
        }

        .employee-reservation-badge {
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .employee-reservation-badge.pending {
          background: #f9eee5;
          color: #b76a2c;
        }

        .employee-reservation-badge.confirmed {
          background: #e8f3eb;
          color: #34734b;
        }

        .employee-reservation-badge.cancelled {
          background: #fff0ed;
          color: #b94a48;
        }

        .employee-reservation-empty {
          background: white;
          border: 1px dashed #d9ded7;
          padding: 45px 20px;
          text-align: center;
          border-radius: 17px;
          color: #89958d;
        }

        .employee-reservation-empty svg {
          font-size: 35px;
          color: #9caf9f;
          margin-bottom: 12px;
        }

        .employee-reservation-empty h3 {
          color: #173f35;
          font-family: Georgia, serif;
          margin: 0 0 7px;
        }

        @media(max-width: 1100px) {
          .employee-reservation-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .employee-reservation-card {
            grid-template-columns: 135px minmax(0, 1fr);
          }
        }

        @media(max-width: 700px) {
          .employee-reservation-hero {
            padding: 25px;
            min-height: 160px;
          }

          .employee-reservation-hero h1 {
            font-size: 27px;
          }

          .employee-reservation-card {
            grid-template-columns: 1fr;
          }

          .employee-reservation-image {
            height: 190px;
          }

          .employee-reservation-content {
            padding: 5px;
          }

          .employee-reservation-details {
            grid-template-columns: 1fr 1fr;
          }

          .employee-reservation-tools {
            flex-direction: column;
          }

          .employee-reservation-tools select {
            width: 100%;
          }
        }

        @media(max-width: 450px) {
          .employee-reservation-stats {
            grid-template-columns: 1fr;
          }

          .employee-reservation-details {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="employee-reservations">

        <section className="employee-reservation-hero">
          <div className="employee-reservation-hero-content">
            <div className="employee-reservation-eyebrow">
              Employee Workspace
            </div>

            <h1>Customer Reservations</h1>

            <p>
              Check reservation details and update their status.
            </p>
          </div>
        </section>

        <div className="employee-reservation-stats">
          {stats.map((stat, index) => (
            <div className="employee-reservation-stat" key={index}>
              <div
                className="employee-reservation-stat-icon"
                style={{
                  color: stat.color,
                  background: stat.background
                }}
              >
                {stat.icon}
              </div>

              <div>
                <span>{stat.title}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>

        <h2 className="employee-reservation-section-title">
          Reservation Management
        </h2>

        <div className="employee-reservation-tools">
          <div className="employee-reservation-search">
            <FiSearch />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by customer, email or table..."
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {filteredReservations.length === 0 ? (
          <div className="employee-reservation-empty">
            <FiCalendar />
            <h3>No reservations found</h3>
            <p>Try another search or change the selected filter.</p>
          </div>
        ) : (
          filteredReservations.map((reservation, index) => (
            <div
              className="employee-reservation-card"
              key={reservation.id}
            >
              <img
                className="employee-reservation-image"
                src={reservationImage}
                alt="TapResto restaurant"
               />

              <div className="employee-reservation-content">

                <div className="employee-reservation-top">
                  <div className="employee-reservation-customer">
                    <div className="employee-reservation-avatar">
                      <FiUser />
                    </div>

                    <div>
                      <h3>{reservation.customer}</h3>
                      <span>{reservation.customerEmail}</span>
                    </div>
                  </div>

                  <span className={`employee-reservation-badge ${getStatusClass(reservation.status)}`}>
                    {reservation.status}
                  </span>
                </div>

                <div className="employee-reservation-details">

                  <div className="employee-reservation-detail">
                    <FiCalendar />
                    <div>
                      <span>Date</span>
                      <strong>{reservation.date}</strong>
                    </div>
                  </div>

                  <div className="employee-reservation-detail">
                    <FiClock />
                    <div>
                      <span>Time</span>
                      <strong>{reservation.time}</strong>
                    </div>
                  </div>

                  <div className="employee-reservation-detail">
                    <FiUsers />
                    <div>
                      <span>Guests</span>
                      <strong>{reservation.guests} people</strong>
                    </div>
                  </div>

                  <div className="employee-reservation-detail">
                    <FiMapPin />
                    <div>
                      <span>Table</span>
                      <strong>{reservation.table}</strong>
                    </div>
                  </div>

                </div>

                <div className="employee-reservation-bottom">
                  <div className="employee-reservation-status">
                    <label>Update status:</label>

                    <select
                      value={reservation.status}
                      onChange={(e) =>
                        changeStatus(reservation, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

              </div>
            </div>
          ))
        )}

      </div>
    </>
  );
}
