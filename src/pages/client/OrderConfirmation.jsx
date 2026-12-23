
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function OrderConfirmation() {
  const orders = useSelector((state) => state.orders.orders);
  const user = useSelector((state) => state.auth.user);

  const myOrders = orders.filter(
    (order) => order.customerEmail === user?.email
  );

  const order = myOrders.length > 0 ? myOrders[myOrders.length - 1] : null;

  return (
    <>
      <style>{`
        .order-confirm-page{max-width:650px;margin:35px auto;background:#fffdf9;border:1px solid #eee8df;border-radius:18px;padding:40px;text-align:center;color:#263d32}
        .order-confirm-icon{width:75px;height:75px;border-radius:50%;background:#e4f1e6;color:#24613b;display:grid;place-items:center;font-size:38px;margin:0 auto 20px}
        .order-confirm-page h1{font:36px Georgia;color:#173f35}
        .order-confirm-page p{color:#85877e;font-size:14px;line-height:1.8}
        .order-confirm-details{text-align:left;background:white;border:1px solid #eee8df;border-radius:12px;padding:20px;margin:25px 0}
        .order-confirm-details p{display:flex;justify-content:space-between;gap:10px}
        .order-confirm-details strong{color:#173f35}
        .order-confirm-total{font-size:18px;color:#c6601f;font-weight:bold}
        .order-confirm-links{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
        .order-confirm-links a{background:#173f35;color:white;padding:13px 20px;border-radius:8px;text-decoration:none;font-size:13px}
        .order-confirm-links a.secondary{background:#e8d8b9;color:#173f35}
      `}</style>

      <div className="order-confirm-page">
        <div className="order-confirm-icon">✓</div>
        <h1>Thank You!</h1>
        <p>Your order has been successfully recorded. We appreciate your trust in TapResto.</p>

        {order ? (
          <div className="order-confirm-details">
            <p><span>Order Number</span><strong>{order.number}</strong></p>
            <p><span>Date</span><strong>{order.date}</strong></p>
            <p><span>Status</span><strong>{order.status}</strong></p>
            <p><span>Items</span><strong>{order.quantity}</strong></p>
            <p className="order-confirm-total">
              <span>Total</span>
              <strong>{Number(order.total).toFixed(2)} MAD</strong>
            </p>
          </div>
        ) : (
          <p>Your order information is not available.</p>
        )}

        <div className="order-confirm-links">
          <Link to="/orders">My Orders</Link>
          <Link className="secondary" to="/menu">Continue Shopping</Link>
        </div>
      </div>
    </>
  );
}
