import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import {
  FiShoppingCart,
  FiCheckCircle,
  FiX
} from "react-icons/fi";

export default function Menu() {
  const dispatch = useDispatch();

  const dishes = useSelector((state) => state.dishes.dishes);
  const cartItems = useSelector((state) => state.cart.items);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [addedDish, setAddedDish] = useState(null);
  const [notification, setNotification] = useState("");

  const categories = ["All", "Main Course", "Starter", "Dessert", "Drinks"];

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));

    setAddedDish(dish.id);
    setNotification(`${dish.name} added to your cart successfully!`);

    setTimeout(() => {
      setAddedDish(null);
    }, 1200);
  };

  const filteredDishes = dishes.filter((dish) => {
    const matchCategory =
      category === "All" || dish.category === category;

    const matchSearch = dish.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch && dish.available !== false;
  });

  return (
    <>
      <style>{`
        .menu-page {
          color: #263d32;
          position: relative;
        }

        .menu-hero {
          padding: 45px;
          border-radius: 18px;
          background: linear-gradient(90deg,#102e26ed,#102e2640),
          url("https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1400") center/cover;
          color: white;
        }

        .menu-hero span {
          color: #d9bd88;
          letter-spacing: 3px;
          font-size: 11px;
        }

        .menu-hero h1 {
          color: #fffffffa;
          font: 45px Georgia;
          margin: 14px 0;
        }

        .menu-hero p {
          color: white;
        }

        .menu-tools {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin: 28px 0;
        }

        .menu-tools input {
          flex: 1;
          min-width: 200px;
          padding: 13px;
          border: 1px solid #e5dfd5;
          border-radius: 8px;
          outline: none;
        }

        .menu-tools input:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px #2e6f7318;
        }

        .menu-tools button {
          padding: 11px 16px;
          border: 1px solid #d9d1c5;
          border-radius: 8px;
          background: #fffdf9;
          color: #173f35;
          cursor: pointer;
          transition: .25s;
        }

        .menu-tools button.active {
          background: #173f35;
          color: white;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        .menu-card {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          width: 100%;
          transition: transform .3s, box-shadow .3s;
        }

        .menu-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px #173f3515;
        }

        .menu-card img {
          width: 100%;
          height: 225px;
          object-fit: cover;
          display: block;
        }

        .menu-card-content {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .menu-card h3 {
          font: 22px Georgia;
          color: #173f35;
          margin: 0 0 8px;
        }

        .menu-card p {
          font-size: 13px;
          color: #85877e;
          line-height: 1.6;
          min-height: 40px;
        }

        .menu-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: auto;
        }

        .menu-card-bottom strong {
          color: #c6601f;
          font-size: 17px;
        }

        .add-cart-btn {
          background: #173f35;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 12px 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          transition: background .25s, transform .25s;
        }

        .add-cart-btn:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        .add-cart-btn.added {
          background: #2e6f73;
          animation: cartPop .35s ease;
        }

        .add-cart-btn svg {
          font-size: 16px;
        }

        @keyframes cartPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }

        .cart-counter {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
          background: #173f35;
          color: white;
          padding: 10px 15px;
          border-radius: 9px;
          font-size: 13px;
          font-weight: 600;
        }

        .cart-counter span {
          background: #c6601f;
          color: white;
          border-radius: 50%;
          min-width: 22px;
          height: 22px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cart-notification {
          position: fixed;
          top: 25px;
          right: 25px;
          z-index: 1000;
          background: #173f35;
          color: white;
          padding: 16px 20px;
          border-radius: 12px;
          box-shadow: 0 8px 30px #0003;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 280px;
          max-width: 380px;
          animation: notificationIn .35s ease;
        }

        .cart-notification svg {
          color: #d9bd88;
          font-size: 23px;
          flex-shrink: 0;
        }

        .notification-text {
          flex: 1;
          font-size: 13px;
          line-height: 1.5;
        }

        .notification-close {
          background: transparent;
          color: white;
          border: 0;
          cursor: pointer;
          font-size: 17px;
        }

        @keyframes notificationIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .menu-empty {
          text-align: center;
          padding: 45px;
          color: #85877e;
        }

        @media (max-width: 700px) {
          .menu-grid {
            grid-template-columns: 1fr;
          }

          .menu-hero {
            padding: 30px 22px;
          }

          .menu-hero h1 {
            font-size: 34px;
          }

          .menu-card img {
            height: 210px;
          }

          .cart-notification {
            right: 12px;
            left: 12px;
            min-width: auto;
          }
        }
      `}</style>

      <div className="menu-page">

        {notification && (
          <div className="cart-notification">
            <FiCheckCircle />
            <div className="notification-text">
              {notification}
            </div>
            <button
              className="notification-close"
              onClick={() => setNotification("")}
            >
              <FiX />
            </button>
          </div>
        )}

        <section className="menu-hero">
          <span>FRESH · DELICIOUS · MADE WITH CARE</span>
          <h1>Our Menu</h1>
          <p>Explore our selection and find your next favorite dish.</p>
        </section>

        <div className="menu-tools">
          <input
            placeholder="Search for a dish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

          <div className="cart-counter">
            <FiShoppingCart />
            My Cart
            <span>{cartCount}</span>
          </div>
        </div>

        {filteredDishes.length === 0 ? (
          <div className="menu-empty">No dishes found.</div>
        ) : (
          <div className="menu-grid">
            {filteredDishes.map((dish) => (
              <article className="menu-card" key={dish.id}>
                <img
                  src={dish.image || "/images/dishes/burger.jpeg"}
                  alt={dish.name}
                />

                <div className="menu-card-content">
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>

                  <div className="menu-card-bottom">
                    <strong>{dish.price} MAD</strong>

                    <button
                      type="button"
                      className={`add-cart-btn ${
                        addedDish === dish.id ? "added" : ""
                      }`}
                      onClick={() => handleAddToCart(dish)}
                    >
                      {addedDish === dish.id ? (
                        <>
                          <FiCheckCircle />
                          Added!
                        </>
                      ) : (
                        <>
                          <FiShoppingCart />
                          Add to Cart
                        </>
                      )}
                    </button>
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
