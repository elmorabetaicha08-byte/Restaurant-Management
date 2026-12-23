
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiCheckCircle,
  FiClock,
  FiPackage,
  FiArrowRight,
  FiCalendar,
  FiDollarSign
} from "react-icons/fi";

export default function MyOrders() {
  const orders = useSelector((state) => state.orders.orders);
  const user = useSelector((state) => state.auth.user);

  const myOrders = orders.filter(
    (order) => order.customerEmail === user?.email
  );

  const completedOrders = myOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const inProgressOrders = myOrders.filter(
    (order) => ["Pending", "Preparing"].includes(order.status)
  ).length;

  const totalSpent = myOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const getStatusClass = (status) => {
    if (status === "Completed") return "completed";
    if (status === "Preparing") return "preparing";
    if (status === "Pending") return "pending";
    if (status === "Cancelled") return "cancelled";
    return "default";
  };

  const getDishImage = (dish) => {
    if (typeof dish === "object" && dish.image) {
      return dish.image;
    }

    const dishName = typeof dish === "object" ? dish.name : dish;

    const imageNames = {
      "Grilled Salmon": "Grilled Salmon.jpeg",
      "Caesar Salad": "Caesar Salad.jpeg",
      "Chocolate Fondant": "Chocolate Fondant.jpeg",
      "Burger": "burger.jpeg",
      "Pasta": "pasta.jpeg",
      "Pizza": "pizza.jpeg",
      "Salad": "salad.jpeg",
      "Drink": "drink.jpeg"
    };

    return `/images/dishes/${imageNames[dishName] || "burger.jpeg"}`;
  };

  const getDishName = (dish) => {
    return typeof dish === "object" ? dish.name : dish;
  };

  const getDishQuantity = (dish, order) => {
    return typeof dish === "object"
      ? dish.quantity || 1
      : order.quantity || 1;
  };

  return (
    <>
      <style>{`
        .myorders-page {
          color: #263d32;
        }

        .myorders-hero {
          padding: 48px;
          border-radius: 18px;
          background:
            linear-gradient(90deg, #102e26ed, #102e2660),
            url("/images/restaurant/interior.png") center/cover;
          color: white;
        }

        .myorders-hero span {
          color: #d9bd88;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: 600;
        }

        .myorders-hero h1 {
          color: white;
          font: 44px Georgia;
          margin: 14px 0;
        }

        .myorders-hero p {
          color: #e5e8e3;
          font-size: 14px;
          margin: 0;
        }

        .myorders-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin: 25px 0;
        }

        .myorders-stat {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 13px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: .25s;
          min-width: 0;
        }

        .myorders-stat:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px #173f3510;
        }

        .myorders-stat-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          border-radius: 12px;
          background: #eaf0eb;
          color: #173f35;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 21px;
        }

        .myorders-stat h3 {
          margin: 0 0 5px;
          font-size: 21px;
          color: #173f35;
          overflow-wrap: anywhere;
        }

        .myorders-stat p {
          margin: 0;
          color: #85877e;
          font-size: 12px;
        }

        .myorders-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin: 32px 0 18px;
        }

        .myorders-heading h2 {
          font: 27px Georgia;
          color: #173f35;
          margin: 0;
        }

        .myorders-heading span {
          font-size: 12px;
          color: #85877e;
        }

        .myorders-list {
          display: grid;
          gap: 18px;
        }

        .myorder-card {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 15px;
          padding: 23px;
          transition: .25s;
        }

        .myorder-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px #173f3510;
        }

        .myorder-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          flex-wrap: wrap;
        }

        .myorder-number {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .myorder-icon {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          background: #173f35;
          color: #eadcc8;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 20px;
        }

        .myorder-card h3 {
          font: 21px Georgia;
          color: #173f35;
          margin: 0 0 6px;
        }

        .myorder-date {
          color: #85877e;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .myorder-status {
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .myorder-status.completed {
          background: #e6f2e9;
          color: #24613b;
        }

        .myorder-status.preparing {
          background: #e5eff2;
          color: #286477;
        }

        .myorder-status.pending {
          background: #fff1d9;
          color: #9a6719;
        }

        .myorder-status.cancelled {
          background: #fbe8e6;
          color: #a53b32;
        }

        .myorder-status.default {
          background: #eeeae3;
          color: #68645c;
        }

        .myorder-divider {
          border: 0;
          border-top: 1px solid #eee8df;
          margin: 20px 0;
        }

        .myorder-dishes {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }

        .myorder-dish {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px;
          background: #f8f5ef;
          border: 1px solid #eee8df;
          border-radius: 11px;
          min-width: 0;
        }

        .myorder-dish img {
          width: 75px;
          height: 75px;
          object-fit: cover;
          border-radius: 9px;
          flex-shrink: 0;
        }

        .myorder-dish-info {
          min-width: 0;
        }

        .myorder-dish-info h4 {
          color: #173f35;
          font-size: 14px;
          margin: 0 0 6px;
        }

        .myorder-dish-info p {
          color: #85877e;
          font-size: 12px;
          margin: 0;
        }

        .myorder-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .myorder-detail {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #85877e;
          font-size: 12px;
          min-width: 0;
        }

        .myorder-detail svg {
          color: #c6601f;
          font-size: 17px;
          flex-shrink: 0;
        }

        .myorder-detail strong {
          display: block;
          color: #173f35;
          font-size: 14px;
          margin-top: 4px;
          overflow-wrap: anywhere;
        }

        .myorder-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f6f2eb;
          border-radius: 9px;
          padding: 14px 16px;
          margin-top: 18px;
        }

        .myorder-total span {
          color: #77776e;
          font-size: 13px;
        }

        .myorder-total strong {
          color: #c6601f;
          font-size: 18px;
        }

        .myorders-empty {
          text-align: center;
          padding: 55px 25px;
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
          margin-top: 28px;
        }

        .myorders-empty-icon {
          width: 65px;
          height: 65px;
          background: #eaf0eb;
          color: #173f35;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin: 0 auto 18px;
        }

        .myorders-empty h2 {
          font: 26px Georgia;
          color: #173f35;
        }

        .myorders-empty p {
          color: #85877e;
          font-size: 13px;
        }

        .myorders-empty a {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: #173f35;
          color: white;
          padding: 12px 20px;
          border-radius: 8px;
          text-decoration: none;
          margin-top: 12px;
          font-size: 13px;
          transition: .25s;
        }

        .myorders-empty a:hover {
          background: #2e6f73;
          transform: translateY(-2px);
        }

        @media(max-width: 1050px) {
          .myorders-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 750px) {
          .myorders-stats {
            grid-template-columns: 1fr;
          }

          .myorder-details {
            grid-template-columns: 1fr;
          }

          .myorders-hero {
            padding: 30px 22px;
          }

          .myorders-hero h1 {
            font-size: 35px;
          }
        }
      `}</style>

      <div className="myorders-page">
        <section className="myorders-hero">
          <span>TAPRESTO · YOUR DINING EXPERIENCE</span>
          <h1>My Orders</h1>
          <p>
            Discover your order history and follow your dining experience.
          </p>
        </section>

        <div className="myorders-stats">
          <div className="myorders-stat">
            <div className="myorders-stat-icon">
              <FiShoppingBag />
            </div>
            <div>
              <h3>{myOrders.length}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className="myorders-stat">
            <div className="myorders-stat-icon">
              <FiCheckCircle />
            </div>
            <div>
              <h3>{completedOrders}</h3>
              <p>Completed Orders</p>
            </div>
          </div>

          <div className="myorders-stat">
            <div className="myorders-stat-icon">
              <FiClock />
            </div>
            <div>
              <h3>{inProgressOrders}</h3>
              <p>In Progress</p>
            </div>
          </div>

          <div className="myorders-stat">
            <div className="myorders-stat-icon">
              <FiDollarSign />
            </div>
            <div>
              <h3>{totalSpent.toFixed(2)} MAD</h3>
              <p>Total Spent</p>
            </div>
          </div>
        </div>

        <div className="myorders-heading">
          <h2>Order History</h2>
          <span>{myOrders.length} order(s) found</span>
        </div>

        {myOrders.length === 0 ? (
          <div className="myorders-empty">
            <div className="myorders-empty-icon">
              <FiPackage />
            </div>
            <h2>No orders yet</h2>
            <p>Your orders will appear here after your first purchase.</p>
            <Link to="/menu">
              Explore Our Menu <FiArrowRight />
            </Link>
          </div>
        ) : (
          <div className="myorders-list">
            {myOrders.map((order) => {
              const dishes = Array.isArray(order.dishes)
                ? order.dishes
                : order.dishes
                  ? [order.dishes]
                  : [];

              return (
                <article className="myorder-card" key={order.id}>
                  <div className="myorder-top">
                    <div className="myorder-number">
                      <div className="myorder-icon">
                        <FiShoppingBag />
                      </div>

                      <div>
                        <h3>{order.number || `Order #${order.id}`}</h3>

                        <div className="myorder-date">
                          <FiCalendar />
                          {order.date || "Date unavailable"}
                        </div>
                      </div>
                    </div>

                    <span className={`myorder-status ${getStatusClass(order.status)}`}>
                      {order.status || "Unknown"}
                    </span>
                  </div>

                  <hr className="myorder-divider" />

                  <div className="myorder-dishes">
                    {dishes.map((dish, index) => (
                      <div className="myorder-dish" key={dish?.id || index}>
                        <img
                          src={getDishImage(dish)}
                          alt={getDishName(dish) || "Dish"}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/images/dishes/burger.jpeg";
                          }}
                        />

                        <div className="myorder-dish-info">
                          <h4>{getDishName(dish) || "Unknown dish"}</h4>
                          <p>
                            Quantity: {getDishQuantity(dish, order)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="myorder-details">
                    <div className="myorder-detail">
                      <FiPackage />
                      <div>
                        Dishes
                        <strong>{dishes.length} dish(es)</strong>
                      </div>
                    </div>

                    <div className="myorder-detail">
                      <FiDollarSign />
                      <div>
                        Total Amount
                        <strong>
                          {Number(order.total || 0).toFixed(2)} MAD
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="myorder-total">
                    <span>Order total</span>
                    <strong>
                      {Number(order.total || 0).toFixed(2)} MAD
                    </strong>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

