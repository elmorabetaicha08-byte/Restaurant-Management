
import { useDispatch, useSelector } from "react-redux";
import { updateReservation } from "../../redux/reservationSlice";
import { useState } from "react";

export default function Reservations() {
  const dispatch = useDispatch();
  const reservations = useSelector((state) => state.reservations.reservations);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch = reservation.customer.toLowerCase().includes(search.toLowerCase()) || reservation.table.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || reservation.status === filter;
    return matchesSearch && matchesFilter;
  });

  const changeStatus = (reservation, status) => {
    dispatch(updateReservation({ ...reservation, status }));
  };

  return (
    <>
      <style>{`
        .employee-reservations{color:#263d32}
        .employee-reservations h1{font-family:Georgia,serif;font-size:32px;margin:0 0 8px}
        .employee-reservations .subtitle{color:#718078;margin-bottom:25px}
        .employee-reservation-tools{display:flex;gap:12px;margin-bottom:20px}
        .employee-reservation-tools input,.employee-reservation-tools select{padding:12px;border:1px solid #ddd8cc;border-radius:10px;background:white;outline:none}
        .employee-reservation-tools input{flex:1;min-width:0}
        .employee-reservation-card{background:white;border:1px solid #e8e4da;border-radius:16px;padding:20px;margin-bottom:14px}
        .employee-reservation-card h3{margin:0;color:#164b3b}
        .employee-reservation-card p{color:#718078;font-size:14px;margin:10px 0}
        .employee-reservation-status{padding:9px;border:1px solid #ddd8cc;border-radius:9px;background:white;color:#263d32}
        .employee-reservation-empty{background:white;padding:30px;text-align:center;border-radius:15px;color:#718078}
        @media(max-width:550px){.employee-reservation-tools{flex-direction:column}}
      `}</style>

      <div className="employee-reservations">
        <h1>Customer Reservations</h1>
        <p className="subtitle">Check reservation details and update their status.</p>

        <div className="employee-reservation-tools">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by customer or table..." />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {filteredReservations.length === 0 ? <div className="employee-reservation-empty">No reservations found.</div> : filteredReservations.map((reservation) => (
          <div className="employee-reservation-card" key={reservation.id}>
            <h3>{reservation.customer}</h3>
            <p>Email: {reservation.customerEmail}</p>
            <p>Date: {reservation.date} | Time: {reservation.time}</p>
            <p>Guests: {reservation.guests} | Table: {reservation.table}</p>
            <label>
              Status:{" "}
              <select className="employee-reservation-status" value={reservation.status} onChange={(e) => changeStatus(reservation, e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </label>
          </div>
        ))}
      </div>
    </>
  );
}
