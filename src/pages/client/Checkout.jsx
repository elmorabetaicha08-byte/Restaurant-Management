
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { clearCart } from "../../redux/cartSlice";
import { addOrder } from "../../redux/orderSlice";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: "",
    paymentMethod: "Cash",
    notes: ""
  });

  const [error, setError] = useState("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!form.name || !form.email || !form.phone || !form.address) {
      setError("Please complete all required fields.");
      return;
    }

    const order = {
      customer: form.name,
      customerEmail: form.email,
      phone: form.phone,
      address: form.address,
      dishes: cartItems.map((item) => item.name),
      quantity: cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
      total: total,
      status: "Pending",
      date: new Date().toISOString().split("T")[0],
      paymentMethod: form.paymentMethod,
      notes: form.notes
    };

    dispatch(addOrder(order));
    dispatch(clearCart());

    navigate("/order-confirmation");
  };

  return (
    <>
      <style>{`
        .checkout-page {
          color: #263d32;
          padding-bottom: 40px;
        }

        .checkout-hero {
          min-height: 220px;
          border-radius: 18px;
          background: linear-gradient(90deg,#102e26ed,#102e2640),
          url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400") center/cover;
          display: flex;
          align-items: center;
          padding: 40px;
          color: white;
          margin-bottom: 35px;
        }

        .checkout-hero span {
          color: #d9bd88;
          font-size: 11px;
          letter-spacing: 3px;
        }

        .checkout-hero h1 {
          font: 43px Georgia;
          margin: 12px 0;
        }

        .checkout-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 25px;
          align-items: start;
        }

        .checkout-form,
        .checkout-summary {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 15px;
          padding: 27px;
        }

        .checkout-form h2,
        .checkout-summary h2 {
          font: 25px Georgia;
          color: #173f35;
          margin: 0 0 22px;
        }

        .checkout-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .checkout-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .checkout-field.full {
          grid-column: 1 / -1;
        }

        .checkout-field label {
          color: #52645a;
          font-size: 12px;
          font-weight: bold;
        }

        .checkout-field input,
        .checkout-field select,
        .checkout-field textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #e5dfd5;
          border-radius: 8px;
          padding: 13px;
          background: white;
          outline: none;
          color: #263d32;
          font: inherit;
          font-size: 13px;
        }

        .checkout-field input:focus,
        .checkout-field select:focus,
        .checkout-field textarea:focus {
          border-color: #2e6f73;
        }

        .checkout-field textarea {
          min-height: 90px;
          resize: vertical;
        }

        .checkout-submit {
          width: 100%;
          background: #173f35;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: bold;
          margin-top: 22px;
        }

        .checkout-submit:hover {
          background: #2e6f73;
        }

        .checkout-item {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border-bottom: 1px solid #eee8df;
          font-size: 13px;
          color: #777;
        }

        .checkout-item strong {
          color: #173f35;
        }

        .checkout-total {
          display: flex;
          justify-content: space-between;
          color: #173f35;
          font-weight: bold;
          font-size: 17px;
          padding-top: 20px;
        }

        .checkout-error {
          background: #fff0ed;
          color: #b64b3b;
          border-radius: 8px;
          padding: 12px;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .checkout-back {
          display: inline-block;
          color: #2e6f73;
          text-decoration: none;
          font-size: 13px;
          margin-top: 20px;
        }

        .checkout-empty {
          text-align: center;
          padding: 60px 20px;
          background: #fffdf9;
          border-radius: 15px;
        }

        .checkout-empty h2 {
          font: 28px Georgia;
          color: #173f35;
        }

        @media(max-width: 800px) {
          .checkout-layout {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 550px) {
          .checkout-hero {
            padding: 25px;
          }

          .checkout-hero h1 {
            font-size: 32px;
          }

          .checkout-fields {
            grid-template-columns: 1fr;
          }

          .checkout-field.full {
            grid-column: auto;
          }
        }
      `}</style>

      <div className="checkout-page">
        <section className="checkout-hero">
          <div>
            <span>ALMOST THERE</span>
            <h1>Complete Your Order</h1>
            <p>Just a few details before enjoying your meal.</p>
          </div>
        </section>

        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <h2>Your cart is empty</h2>
            <p>Add some delicious dishes before checkout.</p>
            <Link to="/menu">Explore Menu</Link>
          </div>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2>Delivery Information</h2>

              {error && (
                <div className="checkout-error">{error}</div>
              )}

              <div className="checkout-fields">
                <div className="checkout-field">
                  <label>Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Payment Method *</label>
                  <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="Cash">Cash on Delivery</option>
                    <option value="Card">Card</option>
                    <option value="Online">Online Payment</option>
                  </select>
                </div>

                <div className="checkout-field full">
                  <label>Delivery Address *</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter your full address"
                    required
                  />
                </div>

                <div className="checkout-field full">
                  <label>Additional Notes</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special instructions?"
                  />
                </div>
              </div>

              <button type="submit" className="checkout-submit">
                Confirm Order · {total.toFixed(2)} MAD
              </button>

              <Link to="/cart" className="checkout-back">
                ← Back to Cart
              </Link>
            </form>

            <aside className="checkout-summary">
              <h2>Your Order</h2>

              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>
                    {(item.price * item.quantity).toFixed(2)} MAD
                  </strong>
                </div>
              ))}

              <div className="checkout-item">
                <span>Delivery</span>
                <strong>Free</strong>
              </div>

              <div className="checkout-total">
                <span>Total</span>
                <span>{total.toFixed(2)} MAD</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
