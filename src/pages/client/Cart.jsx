import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateQuantity,
  clearCart
} from "../../redux/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleQuantity = (id, quantity) => {
    if (quantity >= 1) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  return (
    <>
      <style>{`
        .cart-page {
          color: #263d32;
          padding-bottom: 40px;
        }

        .cart-header {
          background: linear-gradient(90deg, #102e26ed, #102e2640),
          url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400") center/cover;
          min-height: 230px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          padding: 40px;
          color: white;
          margin-bottom: 35px;
        }

        .cart-header span {
          color: #d9bd88;
          letter-spacing: 3px;
          font-size: 11px;
        }

        .cart-header h1 {
          font: 43px Georgia;
          margin: 12px 0;
        }

        .cart-header p {
          color: #eee5d8;
          font-size: 14px;
        }

        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 25px;
          align-items: start;
        }

        .cart-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 20px;
          background: white;
          padding: 17px;
          border: 1px solid #eee8df;
          border-radius: 14px;
        }

        .cart-item img {
          width: 110px;
          height: 100px;
          object-fit: cover;
          border-radius: 10px;
        }

        .cart-info {
          flex: 1;
        }

        .cart-info h3 {
          font: 21px Georgia;
          color: #173f35;
          margin: 0 0 8px;
        }

        .cart-info p {
          color: #888;
          font-size: 13px;
          margin: 0;
        }

        .cart-price {
          color: #c6601f;
          font-weight: bold;
          margin-top: 10px;
        }

        .cart-quantity {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-quantity button {
          width: 30px;
          height: 30px;
          border: 1px solid #ddd;
          background: #fffdf9;
          border-radius: 7px;
          cursor: pointer;
          color: #173f35;
          font-size: 17px;
        }

        .cart-quantity span {
          font-weight: bold;
        }

        .cart-remove {
          border: none;
          background: transparent;
          color: #b64b3b;
          cursor: pointer;
          font-size: 12px;
          margin-top: 10px;
        }

        .cart-summary {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 15px;
          padding: 25px;
          position: sticky;
          top: 20px;
        }

        .cart-summary h2 {
          font: 25px Georgia;
          color: #173f35;
          margin-top: 0;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 13px 0;
          border-bottom: 1px solid #eee8df;
          color: #777;
          font-size: 13px;
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          padding: 20px 0;
          color: #173f35;
          font-weight: bold;
          font-size: 17px;
        }

        .checkout-btn {
          width: 100%;
          background: #173f35;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: bold;
        }

        .checkout-btn:hover {
          background: #2e6f73;
        }

        .continue-link {
          display: block;
          text-align: center;
          color: #777;
          text-decoration: none;
          font-size: 12px;
          margin-top: 16px;
        }

        .empty-cart {
          text-align: center;
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 15px;
          padding: 65px 20px;
        }

        .empty-cart h2 {
          font: 28px Georgia;
          color: #173f35;
        }

        .empty-cart p {
          color: #888;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .empty-cart a {
          display: inline-block;
          background: #173f35;
          color: white;
          padding: 13px 22px;
          border-radius: 8px;
          text-decoration: none;
        }

        @media(max-width: 800px) {
          .cart-layout {
            grid-template-columns: 1fr;
          }

          .cart-summary {
            position: static;
          }
        }

        @media(max-width: 550px) {
          .cart-header {
            padding: 25px;
          }

          .cart-header h1 {
            font-size: 32px;
          }

          .cart-item {
            flex-wrap: wrap;
          }

          .cart-item img {
            width: 85px;
            height: 85px;
          }
        }
      `}</style>

      <div className="cart-page">
        <section className="cart-header">
          <div>
            <span>YOUR SELECTION</span>
            <h1>My Shopping Cart</h1>
            <p>Review your favorite dishes before placing your order.</p>
          </div>
        </section>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Discover our delicious dishes and add your favorites.</p>
            <Link to="/menu">Explore the Menu</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img
                    src={item.image || "/images/dishes/burger.jpeg"}
                    alt={item.name}
                  />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>Price: {item.price} MAD</p>

                    <div className="cart-price">
                      {(item.price * item.quantity).toFixed(2)} MAD
                    </div>

                    <button
                      className="cart-remove"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        handleQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        handleQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </article>
              ))}

              <button
                onClick={() => dispatch(clearCart())}
                style={{
                  alignSelf: "flex-end",
                  border: "none",
                  background: "transparent",
                  color: "#b64b3b",
                  cursor: "pointer",
                  padding: "10px"
                }}
              >
                Clear Cart
              </button>
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Items</span>
                <span>
                  {cartItems.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>{total.toFixed(2)} MAD</span>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>{total.toFixed(2)} MAD</span>
              </div>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>

              <Link to="/menu" className="continue-link">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
