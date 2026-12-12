
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addDish, updateDish, deleteDish } from "../redux/dishSlice";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const categories = ["All", "Starters", "Main Course", "Desserts", "Drinks"];

const dishImages = {
  "Grilled Salmon": "/images/dishes/Grilled Salmon.jpeg",
  "Caesar Salad": "/images/dishes/Caesar Salad.jpeg",
  "Chocolate Fondant": "/images/dishes/Chocolate Fondant.jpeg"
};

export default function Dishes() {
  const dispatch = useDispatch();
  const dishes = useSelector(state => state.dishes.dishes || []);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Main Course",
    description: "",
    price: "",
    image: "",
    available: true
  });

  const filtered = dishes.filter(dish =>
    dish.name?.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || dish.category === category)
  );

  const openForm = dish => {
    setEditing(dish || null);
    setForm(dish ? { ...dish } : {
      name: "",
      category: "Main Course",
      description: "",
      price: "",
      image: "",
      available: true
    });
    setShowModal(true);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const data = {
      ...form,
      price: Number(form.price),
      image: form.image || dishImages[form.name] || ""
    };

    if (editing) {
      dispatch(updateDish({ ...data, id: editing.id }));
    } else {
      dispatch(addDish({ ...data, id: Date.now() }));
    }

    setShowModal(false);
  };

  return (
    <div className="dishes-page">
      <style>{`
        .dishes-page{color:#172522;padding:30px;max-width:1500px;margin:auto}
        .dish-heading{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:28px}
        .dish-heading small{color:#a36a42;letter-spacing:3px;font-size:10px;font-weight:bold}
        .dish-heading h1{font-family:Georgia,serif;font-size:38px;margin:8px 0}
        .dish-heading p{color:#827c73;margin:0}
        .dish-add{background:#0f3d3e;color:white;border:0;padding:13px 20px;border-radius:8px;display:flex;align-items:center;gap:9px;cursor:pointer}
        .dish-banner{height:230px;border-radius:16px;background:linear-gradient(90deg,rgba(5,25,23,.88),rgba(5,25,23,.1)),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400') center/cover;display:flex;align-items:center;padding:35px;color:white;margin-bottom:30px}
        .dish-banner h2{font-family:Georgia,serif;font-size:32px;max-width:400px;font-weight:normal}
        .dish-banner p{color:#eee;font-size:13px}
        .dish-toolbar{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;margin-bottom:24px}
        .dish-search{background:white;border:1px solid #e9e1d7;border-radius:8px;padding:12px 15px;display:flex;align-items:center;gap:10px;min-width:250px}
        .dish-search input{border:0;outline:0;width:100%;background:transparent}
        .dish-categories{display:flex;gap:8px;flex-wrap:wrap}
        .dish-categories button{border:1px solid #e9e1d7;background:white;padding:10px 15px;border-radius:30px;cursor:pointer;color:#6c6c65}
        .dish-categories button.active{background:#0f3d3e;color:white;border-color:#0f3d3e}
        .dish-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:22px}
        .dish-card{background:white;border:1px solid #eee8df;border-radius:13px;overflow:hidden;transition:.25s}
        .dish-card:hover{transform:translateY(-5px);box-shadow:0 12px 30px #17252212}
        .dish-photo{height:185px;position:relative;background:#eee}
        .dish-photo img{width:100%;height:100%;object-fit:cover}
        .dish-status{position:absolute;top:12px;left:12px;background:#e8f4ec;color:#26734d;padding:6px 10px;border-radius:20px;font-size:10px;font-weight:bold}
        .dish-status.unavailable{background:#fbe9e7;color:#b84b42}
        .dish-info{padding:17px}
        .dish-info small{color:#a36a42;text-transform:uppercase;letter-spacing:1px;font-size:10px}
        .dish-info h3{font-family:Georgia,serif;font-size:20px;margin:9px 0}
        .dish-info p{font-size:12px;color:#827c73;line-height:1.6;min-height:38px}
        .dish-bottom{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #eee8df;padding-top:13px;margin-top:13px}
        .dish-price{font-weight:bold;color:#0f3d3e;font-size:18px}
        .dish-actions{display:flex;gap:8px}
        .dish-actions button{border:1px solid #e9e1d7;background:white;border-radius:7px;padding:8px;cursor:pointer}
        .dish-actions button:hover{background:#f2eee8}
        .dish-empty{text-align:center;padding:50px;color:#827c73}
        .dish-overlay{position:fixed;inset:0;background:#0009;display:flex;align-items:center;justify-content:center;z-index:1000;padding:15px}
        .dish-modal{background:#fffdf9;width:100%;max-width:480px;padding:28px;border-radius:14px;max-height:90vh;overflow:auto}
        .dish-modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
        .dish-modal h2{font-family:Georgia,serif;font-weight:normal}
        .dish-modal input,.dish-modal select,.dish-modal textarea{width:100%;padding:12px;margin:7px 0 14px;border:1px solid #e9e1d7;border-radius:7px;box-sizing:border-box;background:white}
        .dish-modal label{font-size:12px;color:#827c73}
        .dish-save{background:#0f3d3e;color:white;border:0;padding:13px;width:100%;border-radius:7px;cursor:pointer}
        @media(max-width:650px){.dishes-page{padding:16px}.dish-heading{align-items:flex-start;flex-direction:column}.dish-heading h1{font-size:30px}.dish-banner{height:190px}.dish-banner h2{font-size:25px}}
      `}</style>

      <div className="dish-heading">
        <div>
          <small>THE RESTAURANT COLLECTION</small>
          <h1>Menu & Dishes</h1>
          <p>Discover and manage your restaurant's culinary collection.</p>
        </div>
        <button className="dish-add" onClick={() => openForm()}>
          <FiPlus /> Add New Dish
        </button>
      </div>

      <section className="dish-banner">
        <div>
          <small>OUR KITCHEN · OUR PASSION</small>
          <h2>Every dish tells a delicious story.</h2>
          <p>Fresh ingredients. Beautiful creations. Unforgettable moments.</p>
        </div>
      </section>

      <div className="dish-toolbar">
        <div className="dish-search">
          <FiSearch />
          <input
            placeholder="Search dishes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="dish-categories">
          {categories.map(c => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="dish-grid">
        {filtered.map(dish => (
          <article className="dish-card" key={dish.id}>
            <div className="dish-photo">
              <img
                src={dishImages[dish.name] || dish.image || dishImages["Grilled Salmon"]}
                alt={dish.name}
                onError={e => {
                  e.currentTarget.src = dishImages["Grilled Salmon"];
                }}
              />
              <span className={`dish-status ${dish.available ? "" : "unavailable"}`}>
                {dish.available ? "AVAILABLE" : "UNAVAILABLE"}
              </span>
            </div>

            <div className="dish-info">
              <small>{dish.category}</small>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>

              <div className="dish-bottom">
                <span className="dish-price">{dish.price} MAD</span>
                <div className="dish-actions">
                  <button onClick={() => openForm(dish)} title="Edit">
                    <FiEdit2 />
                  </button>
                  <button onClick={() => dispatch(deleteDish(dish.id))} title="Delete">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="dish-empty">No dishes found. Add your first dish!</div>
      )}

      {showModal && (
        <div className="dish-overlay">
          <form className="dish-modal" onSubmit={handleSubmit}>
            <div className="dish-modal-head">
              <h2>{editing ? "Edit Dish" : "Add New Dish"}</h2>
              <button type="button" onClick={() => setShowModal(false)}>
                <FiX />
              </button>
            </div>

            <label>Dish name</label>
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />

            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              {categories.filter(c => c !== "All").map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <label>Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />

            <label>Price (MAD)</label>
            <input
              required
              type="number"
              min="0"
              value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })}
            />

            <label>Image URL</label>
            <input
              value={form.image}
              placeholder="Optional"
              onChange={e => setForm({ ...form, image: e.target.value })}
            />

            <label>Availability</label>
            <select
              value={form.available ? "true" : "false"}
              onChange={e => setForm({ ...form, available: e.target.value === "true" })}
            >
              <option value="true">Available</option>
              <option value="false">Unavailable</option>
            </select>

            <button className="dish-save" type="submit">Save Dish</button>
          </form>
        </div>
      )}
    </div>
  );
}
