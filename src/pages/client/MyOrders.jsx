
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function MyOrders() {
  const orders = useSelector((state) => state.orders.orders);
  const user = useSelector((state) => state.auth.user);

  const myOrders = orders.filter(
    (order) => order.customerEmail === user?.email
  );

  return (
    <>
      <style>{`
        .myorders-page{color:#263d32}
        .myorders-hero{padding:40px;border-radius:17px;background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1300") center/cover;color:white}
        .myorders-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .myorders-hero h1{color: #ffffff;font:42px Georgia}
        .myorders-list{display:grid;gap:15px;margin-top:28px}
        .myorder-card{background:#fffdf9;border:1px solid #eee8df;border-radius:13px;padding:22px}
        .myorder-top{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap}
        .myorder-card h3{font:22px Georgia;color:#173f35;margin:0}
        .myorder-card p{font-size:13px;color:#85877e;line-height:1.7}
        .myorder-status{background:#e8f1e9;color:#24613b;padding:7px 12px;border-radius:20px;font-size:12px;height:max-content}
        .myorder-total{color:#c6601f;font-weight:bold}
        .myorders-empty{text-align:center;padding:55px;background:#fffdf9;border-radius:14px;margin-top:25px}
        .myorders-empty a{color:#c6601f}
      `}</style>

      <div className="myorders-page">
        <section className="myorders-hero">
          <span>YOUR HISTORY</span>
          <h1>My Orders</h1>
          <p>Follow your orders and discover your order history.</p>
        </section>

        {myOrders.length === 0 ? (
          <div className="myorders-empty">
            <h2>No orders yet</h2>
            <p>Your orders will appear here.</p>
            <Link to="/menu">Explore our Menu</Link>
          </div>
        ) : (
          <div className="myorders-list">
            {myOrders.map((order) => (
              <article className="myorder-card" key={order.id}>
                <div className="myorder-top">
                  <div>
                    <h3>{order.number}</h3>
                    <p>Date: {order.date}</p>
                  </div>
                  <span className="myorder-status">{order.status}</span>
                </div>

                <p><strong>Dishes:</strong> {order.dishes.join(", ")}</p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
                <div className="myorder-total">
                  Total: {Number(order.total).toFixed(2)} MAD
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
