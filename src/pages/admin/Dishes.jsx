
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addDish,
  updateDish,
  deleteDish
} from "../../redux/dishSlice";

function Dishes() {
  const dispatch = useDispatch();

  const dishes = useSelector((state) => state.dishes.dishes);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Main Course",
    price: "",
    description: "",
    image: "",
    available: true
  });

  const categories = [
    "Toutes",
    "Main Course",
    "Starter",
    "Dessert",
    "Drinks"
  ];

  const filteredDishes = dishes.filter((dish) => {
    const matchSearch = dish.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "Toutes" || dish.category === category;

    return matchSearch && matchCategory;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      category: "Main Course",
      price: "",
      description: "",
      image: "",
      available: true
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || Number(form.price) <= 0) {
      return;
    }

    const dishData = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      image: form.image.trim() || "/images/dishes/burger.jpeg"
    };

    if (editId !== null) {
      dispatch(
        updateDish({
          ...dishData,
          id: editId
        })
      );
    } else {
      dispatch(
        addDish(dishData)
      );
    }

    resetForm();
  };

  const handleEdit = (dish) => {
    setForm({
      name: dish.name,
      category: dish.category,
      price: dish.price,
      description: dish.description || "",
      image: dish.image || "",
      available: dish.available
    });

    setEditId(dish.id);
    setShowForm(true);
  };

  const handleDelete = () => {
    if (deleteId !== null) {
      dispatch(deleteDish(deleteId));
      setDeleteId(null);
    }
  };

  const handleAvailability = (dish) => {
    dispatch(
      updateDish({
        ...dish,
        available: !dish.available
      })
    );
  };

  return (
    <div className="dishes-page">

      <style>{`
        .dishes-page {
          padding: 30px;
          color: #0A0F14;
          font-family: Arial, sans-serif;
        }

        .dishes-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        .dishes-header h1 {
          color: #0F3D3E;
          margin: 0 0 8px;
          font-size: 28px;
        }

        .dishes-header p {
          color: #777;
          margin: 0;
        }

        .add-dish-btn {
          background: #0F3D3E;
          color: white;
          border: none;
          padding: 13px 20px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: bold;
        }

        .add-dish-btn:hover {
          background: #2E6F73;
        }

        .dish-tools {
          display: flex;
          gap: 12px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .dish-tools input,
        .dish-tools select {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          background: white;
          outline: none;
        }

        .dish-tools input {
          flex: 1;
          min-width: 180px;
        }

        .dish-tools select {
          min-width: 190px;
        }

        .dishes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .dish-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          border: 1px solid #eee;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04);
        }

        .dish-card img {
          width: 100%;
          height: 190px;
          object-fit: cover;
        }

        .dish-card-content {
          padding: 18px;
        }

        .dish-card-content h3 {
          color: #0F3D3E;
          margin: 12px 0 8px;
        }

        .dish-card-content p {
          color: #777;
          font-size: 13px;
          line-height: 1.5;
          min-height: 38px;
        }

        .dish-category {
          background: #EADCC8;
          color: #654c34;
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
        }

        .available,
        .unavailable {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          margin-left: 6px;
        }

        .available {
          color: #247344;
          background: #e1f3e9;
        }

        .unavailable {
          color: #b33a3a;
          background: #fbe3e3;
        }

        .dish-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 15px;
        }

        .dish-price {
          font-weight: bold;
          color: #C6601F;
          font-size: 17px;
        }

        .dish-actions {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
        }

        .dish-actions button {
          border: none;
          padding: 8px 10px;
          border-radius: 7px;
          cursor: pointer;
        }

        .edit-btn {
          background: #e5eeee;
          color: #0F3D3E;
        }

        .delete-btn {
          background: #fbe3e3;
          color: #b33a3a;
        }

        .availability-btn {
          background: #EADCC8;
          color: #654c34;
        }

        .dish-form {
          background: white;
          padding: 25px;
          border-radius: 14px;
          margin-bottom: 25px;
          border: 1px solid #eee;
        }

        .dish-form h2 {
          color: #0F3D3E;
          margin-top: 0;
        }

        .dish-form form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .dish-form input,
        .dish-form select,
        .dish-form textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font: inherit;
        }

        .dish-form textarea {
          grid-column: 1 / -1;
          min-height: 80px;
          resize: vertical;
        }

        .availability-field {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #555;
          font-size: 14px;
        }

        .availability-field input {
          width: auto;
        }

        .form-buttons {
          grid-column: 1 / -1;
          display: flex;
          gap: 10px;
        }

        .form-buttons button {
          padding: 11px 18px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .save-btn {
          background: #0F3D3E;
          color: white;
        }

        .cancel-btn {
          background: #eee;
          color: #333;
        }

        .empty-dishes {
          background: white;
          padding: 40px;
          text-align: center;
          border-radius: 12px;
          color: #777;
        }

        .delete-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1000;
        }

        .delete-modal-content {
          background: white;
          padding: 30px;
          border-radius: 15px;
          width: 100%;
          max-width: 380px;
          text-align: center;
        }

        .delete-modal-content h2 {
          color: #0F3D3E;
        }

        .delete-modal-content p {
          color: #777;
          line-height: 1.5;
        }

        .modal-buttons {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 20px;
        }

        .modal-buttons button {
          padding: 11px 17px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .confirm-delete {
          background: #b33a3a;
          color: white;
        }

        .cancel-delete {
          background: #eee;
          color: #333;
        }

        @media (max-width: 950px) {
          .dishes-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .dishes-page {
            padding: 15px;
          }

          .dishes-grid,
          .dish-form form {
            grid-template-columns: 1fr;
          }

          .dish-form textarea,
          .form-buttons {
            grid-column: auto;
          }
        }
      `}</style>

      <div className="dishes-header">
        <div>
          <h1>Gestion des plats</h1>
          <p>Ajoutez et gérez les plats de votre restaurant.</p>
        </div>

        <button
          className="add-dish-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Ajouter un plat
        </button>
      </div>

      {showForm && (
        <div className="dish-form">
          <h2>
            {editId !== null ? "Modifier le plat" : "Ajouter un plat"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Nom du plat"
              value={form.name}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="Main Course">Main Course</option>
              <option value="Starter">Starter</option>
              <option value="Dessert">Dessert</option>
              <option value="Drinks">Drinks</option>
            </select>

            <input
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Prix en DH"
              value={form.price}
              onChange={handleChange}
              required
            />

            <input
              name="image"
              placeholder="Chemin de l'image"
              value={form.image}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Description du plat"
              value={form.description}
              onChange={handleChange}
            />

            <label className="availability-field">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) =>
                  setForm({
                    ...form,
                    available: e.target.checked
                  })
                }
              />
              Plat disponible
            </label>

            <div className="form-buttons">
              <button className="save-btn" type="submit">
                Enregistrer
              </button>

              <button
                className="cancel-btn"
                type="button"
                onClick={resetForm}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dish-tools">
        <input
          type="text"
          placeholder="Rechercher un plat..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filteredDishes.length === 0 ? (
        <div className="empty-dishes">
          Aucun plat trouvé.
        </div>
      ) : (
        <div className="dishes-grid">
          {filteredDishes.map((dish) => (
            <div className="dish-card" key={dish.id}>
              <img
                src={dish.image || "/images/dishes/burger.jpeg"}
                alt={dish.name}
              />

              <div className="dish-card-content">
                <span className="dish-category">
                  {dish.category}
                </span>

                <span className={dish.available ? "available" : "unavailable"}>
                  {dish.available ? "Disponible" : "Indisponible"}
                </span>

                <h3>{dish.name}</h3>

                <p>{dish.description}</p>

                <div className="dish-bottom">
                  <span className="dish-price">
                    {dish.price} DH
                  </span>

                  <div className="dish-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(dish)}
                    >
                      Modifier
                    </button>

                    <button
                      className="availability-btn"
                      onClick={() => handleAvailability(dish)}
                    >
                      {dish.available ? "Désactiver" : "Activer"}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => setDeleteId(dish.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteId !== null && (
        <div className="delete-modal">
          <div className="delete-modal-content">
            <h2>Supprimer le plat ?</h2>

            <p>
              Cette action supprimera définitivement ce plat de la liste.
              Voulez-vous continuer ?
            </p>

            <div className="modal-buttons">
              <button
                className="cancel-delete"
                onClick={() => setDeleteId(null)}
              >
                Annuler
              </button>

              <button
                className="confirm-delete"
                onClick={handleDelete}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dishes;