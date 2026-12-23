
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function EmployeeDashboard() {
  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.orders.orders);
  const reservations = useSelector((state) => state.reservations.reservations);

  const preparingOrders = orders.filter((order) => order.status === "Preparing").length;
  const pendingOrders = orders.filter((order) => order.status === "Pending").length;
  const pendingReservations = reservations.filter((reservation) => reservation.status === "Pending").length;

  return (
    <>
      <style>{`
        .emp-dashboard{color:#263d32}
        .emp-welcome{background:linear-gradient(120deg,#103d32,#286b59);color:white;padding:35px;border-radius:22px;margin-bottom:28px}
        .emp-welcome h1{font-family:Georgia,serif;font-size:30px;margin:0 0 10px}
        .emp-welcome p{color:#d7e8df;margin:0}
        .emp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:28px}
        .emp-stat{background:white;padding:24px;border-radius:17px;border:1px solid #e8e4da}
        .emp-stat span{color:#718078;font-size:13px}
        .emp-stat h2{font-size:30px;margin:12px 0 0;color:#164b3b}
        .emp-links{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
        .emp-link{background:white;border:1px solid #e8e4da;border-radius:17px;padding:24px;text-decoration:none;color:#263d32;transition:.2s}
        .emp-link:hover{transform:translateY(-4px);border-color:#2e6f73}
        .emp-link h3{margin:0 0 9px;color:#164b3b}
        .emp-link p{margin:0;color:#718078;font-size:14px}
        @media(max-width:700px){.emp-stats,.emp-links{grid-template-columns:1fr}}
      `}</style>

      <div className="emp-dashboard">
        <section className="emp-welcome">
          <h1>Welcome, {user?.name || "Employee"}!</h1>
          <p>Welcome to your TapResto workspace. Manage your daily activities here.</p>
        </section>

        <div className="emp-stats">
          <div className="emp-stat"><span>Orders to prepare</span><h2>{preparingOrders}</h2></div>
          <div className="emp-stat"><span>Pending orders</span><h2>{pendingOrders}</h2></div>
          <div className="emp-stat"><span>Pending reservations</span><h2>{pendingReservations}</h2></div>
        </div>

        <div className="emp-links">
          <Link to="/orders" className="emp-link"><h3>Orders</h3><p>View and update restaurant orders.</p></Link>
          <Link to="/reservations" className="emp-link"><h3>Reservations</h3><p>Check upcoming customer reservations.</p></Link>
          <Link to="/tasks" className="emp-link"><h3>My Tasks</h3><p>Organize and follow your daily tasks.</p></Link>
          <Link to="/profile" className="emp-link"><h3>My Profile</h3><p>View and update your personal information.</p></Link>
        </div>
      </div>
    </>
  );
}
