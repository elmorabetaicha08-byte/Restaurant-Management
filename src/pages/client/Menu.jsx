import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
export default function Menu() {
  const dispatch = useDispatch();
  const dishes = useSelector((state) => state.dishes.dishes);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = ["All", "Main Course", "Starter", "Dessert", "Drinks"];

  const filteredDishes = dishes.filter((dish) => {
    const matchCategory = category === "All" || dish.category === category;
    const matchSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch && dish.available !== false;
  });

  return (
    <>
      <style>{`
        .menu-page {
        color: #263d32;
        }

        .menu-hero {
        padding: 45px;
        border-radius: 18px;
        background: linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1400") center/cover;
        color: white;
        }

        .menu-hero span {
        color: #d9bd88;
        letter-spacing: 3px;
        font-size: 11px;
        }

        .menu-hero h1 {
        color:  #fffffffa;
        font: 45px Georgia;
        margin: 14px 0;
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
        }

        .menu-tools button {
        padding: 11px 16px;
        border: 1px solid #d9d1c5;
        border-radius: 8px;
        background: #fffdf9;
        color: #173f35;
        cursor: pointer;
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
        }

        .menu-card button {
        background: #173f35;
        color: white;
        border: 0;
        border-radius: 7px;
        padding: 12px 16px;
        cursor: pointer;
        }

        .menu-card button:hover {
        background: #2e6f73;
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
        }
      `}</style>

      <div className="menu-page">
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
                    <button onClick={() => dispatch(addToCart(dish))}>
                        Add to Cart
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
