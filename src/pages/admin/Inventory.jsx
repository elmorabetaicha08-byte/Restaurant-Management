
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addInventory,
  updateInventory,
  deleteInventory
} from "../../redux/inventorySlice";

function Inventory() {
  const dispatch = useDispatch();

  const inventory = useSelector((state) => state.inventory.inventory);

  const emptyForm = {
    name: "",
    category: "Ingredients",
    quantity: "",
    unit: "kg",
    minimum: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);

  const filteredInventory = inventory.filter((item) => {
    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      filterCategory === "All" || item.category === filterCategory;

    return searchMatch && categoryMatch;
  });

  const totalProducts = inventory.length;

  const lowStock = inventory.filter(
    (item) => Number(item.quantity) <= Number(item.minimum)
  ).length;

  const totalQuantity = inventory.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const openAddForm = () => {
    setEditingItem(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      minimum: item.minimum
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameExists = inventory.some(
      (item) =>
        item.name.toLowerCase() === form.name.trim().toLowerCase() &&
        item.id !== editingItem?.id
    );

    if (nameExists) {
      alert("This product already exists!");
      return;
    }

    const itemData = {
      ...form,
      name: form.name.trim(),
      quantity: Number(form.quantity),
      minimum: Number(form.minimum)
    };

    if (editingItem) {
      dispatch(
        updateInventory({
          id: editingItem.id,
          ...itemData
        })
      );
    } else {
      dispatch(addInventory(itemData));
    }

    closeForm();
  };

  const handleDelete = () => {
    dispatch(deleteInventory(itemToDelete.id));
    setItemToDelete(null);
  };

  const getStockStatus = (item) => {
    if (Number(item.quantity) <= Number(item.minimum)) {
      return "Low Stock";
    }

    return "In Stock";
  };

  return (
    <div className="inventory-page">
      <style>{`
        .inventory-page {
          min-height: 100vh;
          padding: 30px;
          background: #f7f5f0;
          color: #0a0f14;
          font-family: 'DM Sans', sans-serif;
        }

        .inventory-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .inventory-header h1 {
          margin: 0 0 8px;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          color: #0f3d3e;
        }

        .inventory-header p {
          margin: 0;
          color: #777;
          font-size: 14px;
        }

        .inventory-add-btn {
          background: #0f3d3e;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 13px 19px;
          cursor: pointer;
          font-weight: 600;
        }

        .inventory-add-btn:hover {
          background: #2e6f73;
        }

        .inventory-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 25px;
        }

        .inventory-stat {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .inventory-stat span {
          display: block;
          color: #888;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .inventory-stat strong {
          font-size: 26px;
          color: #0f3d3e;
        }

        .inventory-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .inventory-search,
        .inventory-filter {
          background: white;
          border: 1px solid #e5ded4;
          border-radius: 9px;
          padding: 12px 14px;
          outline: none;
          font-size: 14px;
        }

        .inventory-search {
          flex: 1;
        }

        .inventory-search:focus,
        .inventory-filter:focus,
        .inventory-form input:focus,
        .inventory-form select:focus {
          border-color: #2e6f73;
          box-shadow: 0 0 0 3px rgba(46, 111, 115, 0.1);
        }

        .inventory-table-container {
          background: white;
          border: 1px solid #eee8df;
          border-radius: 13px;
          overflow-x: auto;
          box-shadow: 0 4px 15px rgba(10, 15, 20, 0.03);
        }

        .inventory-table {
          width: 100%;
          min-width: 750px;
          border-collapse: collapse;
        }

        .inventory-table th {
          background: #f1eee8;
          color: #52605d;
          font-size: 12px;
          text-align: left;
          padding: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .inventory-table td {
          padding: 17px 16px;
          border-bottom: 1px solid #f0ece6;
          font-size: 13px;
        }

        .inventory-table tr:last-child td {
          border-bottom: none;
        }

        .inventory-product-name {
          font-weight: 700;
          color: #0f3d3e;
        }

        .inventory-category {
          color: #6b7773;
        }

        .inventory-status {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
        }

        .inventory-status.good {
          background: #e5f2e9;
          color: #267344;
        }

        .inventory-status.low {
          background: #fbe9e6;
          color: #b74332;
        }

        .inventory-actions {
          display: flex;
          gap: 8px;
        }

        .inventory-edit,
        .inventory-delete {
          border: none;
          border-radius: 7px;
          padding: 8px 11px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .inventory-edit {
          background: #e8f0ef;
          color: #0f3d3e;
        }

        .inventory-delete {
          background: #fbe9e6;
          color: #b74332;
        }

        .inventory-empty {
          text-align: center;
          padding: 35px;
          color: #888;
        }

        .inventory-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 20, 0.55);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .inventory-modal {
          background: white;
          width: 100%;
          max-width: 480px;
          border-radius: 15px;
          padding: 28px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .inventory-modal h2 {
          margin: 0 0 22px;
          color: #0f3d3e;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
        }

        .inventory-form {
          display: grid;
          gap: 14px;
        }

        .inventory-form label {
          display: grid;
          gap: 7px;
          font-size: 13px;
          color: #485451;
          font-weight: 600;
        }

        .inventory-form input,
        .inventory-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e5ded4;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .inventory-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 10px;
        }

        .inventory-cancel,
        .inventory-save {
          border: none;
          border-radius: 8px;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: 600;
        }

        .inventory-cancel {
          background: #eeeae4;
          color: #444;
        }

        .inventory-save {
          background: #0f3d3e;
          color: white;
        }

        .inventory-delete-modal {
          max-width: 400px;
          text-align: center;
        }

        .inventory-delete-modal p {
          color: #777;
          font-size: 14px;
          line-height: 1.6;
        }

        @media (max-width: 700px) {
          .inventory-page {
            padding: 18px;
          }

          .inventory-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .inventory-stats {
            grid-template-columns: 1fr;
          }

          .inventory-toolbar {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="inventory-header">
        <div>
          <h1>Inventory</h1>
          <p>Monitor your restaurant ingredients and stock levels.</p>
        </div>

        <button className="inventory-add-btn" onClick={openAddForm}>
          + Add Product
        </button>
      </div>

      <div className="inventory-stats">
        <div className="inventory-stat">
          <span>Total Products</span>
          <strong>{totalProducts}</strong>
        </div>

        <div className="inventory-stat">
          <span>Low Stock Alerts</span>
          <strong>{lowStock}</strong>
        </div>

        <div className="inventory-stat">
          <span>Total Quantity</span>
          <strong>{totalQuantity}</strong>
        </div>
      </div>

      <div className="inventory-toolbar">
        <input
          className="inventory-search"
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="inventory-filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Seafood">Seafood</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Ingredients">Ingredients</option>
          <option value="Meat">Meat</option>
          <option value="Drinks">Drinks</option>
        </select>
      </div>

      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Minimum</th>
              <th>Stock Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInventory.length > 0 ? (
              filteredInventory.map((item) => (
                <tr key={item.id}>
                  <td className="inventory-product-name">{item.name}</td>
                  <td className="inventory-category">{item.category}</td>
                  <td>
                    {item.quantity} {item.unit}
                  </td>
                  <td>
                    {item.minimum} {item.unit}
                  </td>
                  <td>
                    <span
                      className={`inventory-status ${
                        getStockStatus(item) === "Low Stock" ? "low" : "good"
                      }`}
                    >
                      {getStockStatus(item)}
                    </span>
                  </td>
                  <td>
                    <div className="inventory-actions">
                      <button
                        className="inventory-edit"
                        onClick={() => openEditForm(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="inventory-delete"
                        onClick={() => setItemToDelete(item)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="inventory-empty">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="inventory-overlay">
          <div className="inventory-modal">
            <h2>{editingItem ? "Edit Product" : "Add New Product"}</h2>

            <form className="inventory-form" onSubmit={handleSubmit}>
              <label>
                Product Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </label>

              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="Ingredients">Ingredients</option>
                  <option value="Seafood">Seafood</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Meat">Meat</option>
                  <option value="Drinks">Drinks</option>
                </select>
              </label>

              <label>
                Quantity
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="0"
                  step="any"
                  required
                />
              </label>

              <label>
                Unit
                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                  required
                >
                  <option value="kg">kg</option>
                  <option value="L">L</option>
                  <option value="piece">piece</option>
                  <option value="box">box</option>
                  <option value="g">g</option>
                </select>
              </label>

              <label>
                Minimum Quantity
                <input
                  type="number"
                  name="minimum"
                  value={form.minimum}
                  onChange={handleChange}
                  placeholder="Enter minimum quantity"
                  min="0"
                  step="any"
                  required
                />
              </label>

              <div className="inventory-modal-actions">
                <button
                  type="button"
                  className="inventory-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="inventory-save">
                  {editingItem ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {itemToDelete && (
        <div className="inventory-overlay">
          <div className="inventory-modal inventory-delete-modal">
            <h2>Delete Product?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{itemToDelete.name}</strong> from your inventory?
            </p>

            <div className="inventory-modal-actions">
              <button
                className="inventory-cancel"
                onClick={() => setItemToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="inventory-delete"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
