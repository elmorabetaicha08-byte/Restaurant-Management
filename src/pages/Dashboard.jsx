
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiShoppingBag, FiCalendar, FiUsers, FiCoffee,
  FiDollarSign, FiMonitor, FiArrowUpRight
} from "react-icons/fi";

export default function Dashboard() {
  const dishes = useSelector(state => state.dishes.dishes || []);
  const orders = useSelector(state => state.orders.orders || []);
  const reservations = useSelector(state => state.reservations.reservations || []);
  const customers = useSelector(state => state.customers.customers || []);
  const tables = useSelector(state => state.tables.tables || []);
  const payments = useSelector(state => state.payments.payments || []);
  const user = useSelector(state => state.auth.user);

  const revenue = payments
    .filter(p => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const preparing = orders.filter(o => o.status === "Preparing").length;
  const availableTables = tables.filter(t => t.status === "Available").length;
  const today = new Date().toISOString().slice(0, 10);
  const todayReservations = reservations.filter(r => r.date === today).length;

  const recentOrders = [...orders].slice(-5).reverse();

  const stats = [
    { label: "Total Orders", value: orders.length, icon: <FiShoppingBag />, color: "#e9eee7" },
    { label: "Reservations Today", value: todayReservations, icon: <FiCalendar />, color: "#f3eadc" },
    { label: "Total Customers", value: customers.length, icon: <FiUsers />, color: "#e8edee" },
    { label: "Available Dishes", value: dishes.filter(d => d.available !== false).length, icon: <FiCoffee />, color: "#f2e9e5" },
    { label: "Revenue", value: `${revenue.toLocaleString()} DH`, icon: <FiDollarSign />, color: "#e9eee7" },
    { label: "Available Tables", value: availableTables, icon: <FiMonitor />, color: "#f3eadc" }
  ];

  return (
    <>
      <style>{`
        .dash-page{color:#263d32}
        .dash-welcome{min-height:290px;border-radius:19px;padding:38px;display:flex;align-items:center;justify-content:space-between;gap:20px;background:linear-gradient(90deg,#102e26ed,#102e2640),url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1500') center/cover;color:white;margin-bottom:27px}
        .dash-welcome small{letter-spacing:3px;color:#d9bd88;font-size:10px}
        .dash-welcome h1{font:43px Georgia;margin:13px 0}
        .dash-welcome p{font-size:13px;color:#eee5d8;line-height:1.8;max-width:460px}
        .dash-welcome a{display:inline-flex;align-items:center;gap:9px;background:#e8d8b9;color:#173f35;padding:13px 18px;border-radius:8px;text-decoration:none;font-size:12px;font-weight:bold;margin-top:10px}
        .dash-section-title{display:flex;justify-content:space-between;align-items:center;margin:25px 0 17px}
        .dash-section-title h2{font:25px Georgia;margin:0;color:#173f35}
        .dash-section-title span{font-size:11px;color:#969187}
        .dash-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:15px}
        .dash-stat{background:#fffdf9;border:1px solid #eee8df;border-radius:13px;padding:20px}
        .dash-stat-top{display:flex;justify-content:space-between;align-items:center}
        .dash-stat-icon{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:18px;color:#173f35}
        .dash-stat small{font-size:11px;color:#88887f}
        .dash-stat h3{font:27px Georgia;margin:15px 0 0;color:#173f35}
        .dash-bottom{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;margin-top:18px}
        .dash-panel{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;padding:22px;min-width:0}
        .dash-panel h3{font:22px Georgia;margin:0 0 18px;color:#173f35}
        .dash-order{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #f0ece5;font-size:12px}
        .dash-order:last-child{border-bottom:0}
        .dash-order strong{display:block;color:#263d32;margin-bottom:5px}
        .dash-order small{color:#929087}
        .dash-order-price{font-weight:bold;color:#173f35;white-space:nowrap}
        .dash-status{background:#f5eddd;color:#a47a36;padding:6px 9px;border-radius:20px;font-size:10px}
        .dash-status.Completed{background:#e7efe7;color:#26734d}
        .dash-status.Cancelled{background:#f7e8e5;color:#b84b42}
        .dash-shortcut{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #f0ece5;text-decoration:none;color:#173f35;font-size:13px}
        .dash-shortcut:last-child{border:0}
        .dash-shortcut svg{color:#b18a50}
        .dash-empty{color:#969187;font-size:13px;padding:20px 0}
        @media(max-width:750px){.dash-welcome{padding:25px;min-height:250px}.dash-welcome h1{font-size:32px}.dash-bottom{grid-template-columns:1fr}}
      `}</style>

      <div className="dash-page">
        <section className="dash-welcome">
          <div>
            <small>YOUR RESTAURANT · YOUR SUCCESS</small>
            <h1>Welcome back, {user?.name || user?.username || "Administrator"}.</h1>
            <p>Here is an overview of your restaurant. Manage your team, follow your orders and create memorable experiences for your guests.</p>
            <Link to="/orders">View Orders <FiArrowUpRight /></Link>
          </div>
        </section>

        <div className="dash-section-title">
          <h2>Business Overview</h2>
          <span>Restaurant statistics</span>
        </div>

        <div className="dash-stats">
          {stats.map((s, index) => (
            <article className="dash-stat" key={index}>
              <div className="dash-stat-top">
                <small>{s.label}</small>
                <div className="dash-stat-icon" style={{background:s.color}}>{s.icon}</div>
              </div>
              <h3>{s.value}</h3>
            </article>
          ))}
        </div>

        <div className="dash-bottom">
          <section className="dash-panel">
            <h3>Recent Orders</h3>
            {recentOrders.length === 0 ? (
              <p className="dash-empty">No orders available yet.</p>
            ) : recentOrders.map(order => (
              <div className="dash-order" key={order.id}>
                <div>
                  <strong>Order #{order.number}</strong>
                  <small>{order.customer}</small>
                </div>
                <div>
                  <span className={`dash-status ${order.status}`}>{order.status}</span>
                  <div className="dash-order-price">{Number(order.total || 0).toLocaleString()} DH</div>
                </div>
              </div>
            ))}
          </section>

          <section className="dash-panel">
            <h3>Quick Access</h3>
            <Link className="dash-shortcut" to="/reservations">Reservations <FiArrowUpRight /></Link>
            <Link className="dash-shortcut" to="/dishes">Manage Menu <FiArrowUpRight /></Link>
            <Link className="dash-shortcut" to="/employees">Our Team <FiArrowUpRight /></Link>
            <Link className="dash-shortcut" to="/inventory">Inventory <FiArrowUpRight /></Link>
            <Link className="dash-shortcut" to="/payments">Payments <FiArrowUpRight /></Link>
            <p className="dash-empty">{preparing} orders currently being prepared.</p>
          </section>
        </div>
      </div>
    </>
  );
}
