
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addInventory,
  updateInventory,
  deleteInventory
} from "../../redux/inventorySlice";
import {
  FiPackage,
  FiAlertTriangle,
  FiLayers,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiBox
} from "react-icons/fi";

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
  const [error, setError] = useState("");

  const filteredInventory = inventory.filter((item) => {
    const searchMatch = (item.name || "")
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
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const openAddForm = () => {
    setEditingItem(null);
    setForm(emptyForm);
    setError("");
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
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameExists = inventory.some(
      (item) =>
        item.name.toLowerCase() === form.name.trim().toLowerCase() &&
        item.id !== editingItem?.id
    );

    if (nameExists) {
      setError("This product already exists in your inventory.");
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
    return Number(item.quantity) <= Number(item.minimum)
      ? "Low Stock"
      : "In Stock";
  };

  return (
    <div className="inventory-page">
      <style>{`
        .inventory-page {
          min-height: 100vh;
          padding: 32px;
          background: #f5f2eb;
          color: #172b25;
          font-family: 'DM Sans', sans-serif;
        }

        .inventory-hero {
          position: relative;
          overflow: hidden;
          min-height: 225px;
          padding: 38px;
          border-radius: 18px;
          margin-bottom: 28px;
          background:
            linear-gradient(90deg, rgba(10,35,29,.96), rgba(15,61,62,.78)),
            url('/images/restaurant/interior.png') center/cover;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          color: white;
          box-shadow: 0 12px 30px rgba(15,61,62,.13);
        }

        .inventory-hero::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 1px solid rgba(218,184,120,.25);
          border-radius: 50%;
          right: 16%;
          top: -115px;
        }

        .inventory-hero-content {
          position: relative;
          z-index: 1;
        }

        .inventory-eyebrow {
          color: #d9b77e;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 13px;
          font-weight: 700;
        }

        .inventory-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: 38px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .inventory-hero p {
          color: #d4dfd9;
          font-size: 14px;
          margin: 0;
          max-width: 480px;
          line-height: 1.7;
        }

        .inventory-add-btn {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          background: #d5b477;
          color: #142c25;
          border: none;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s;
          white-space: nowrap;
        }

        .inventory-add-btn:hover {
          background: #e7ca91;
          transform: translateY(-2px);
        }

        .inventory-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 27px;
        }

        .inventory-stat {
          background: #fff;
          border: 1px solid #e9e2d6;
          border-radius: 13px;
          padding: 23px;
          display: flex;
          align-items: center;
          gap: 17px;
          box-shadow: 0 5px 18px rgba(20,40,32,.035);
        }

        .inventory-stat-icon {
          width: 49px;
          height: 49px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf0eb;
          color: #174b3e;
          font-size: 21px;
          flex-shrink: 0;
        }

        .inventory-stat:nth-child(2) .inventory-stat-icon {
          background: #f9ece7;
          color: #b45c4b;
        }

        .inventory-stat:nth-child(3) .inventory-stat-icon {
          background: #f6efe0;
          color: #a47b3e;
        }

        .inventory-stat span {
          display: block;
          color: #89918c;
          font-size: 12px;
          margin-bottom: 7px;
        }

        .inventory-stat strong {
          display: block;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          font-weight: 600;
        }

        .inventory-section {
          background: white;
          border: 1px solid #e9e2d6;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 5px 18px rgba(20,40,32,.035);
        }

        .inventory-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .inventory-section-heading h2 {
          margin: 0 0 6px;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          font-weight: 600;
        }

        .inventory-section-heading p {
          margin: 0;
          color: #929994;
          font-size: 12px;
        }

        .inventory-count {
          background: #edf2ed;
          color: #245344;
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
        }

        .inventory-toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .inventory-search-box {
          flex: 1;
          position: relative;
        }

        .inventory-search-box svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #89948e;
        }

        .inventory-search,
        .inventory-filter {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 14px;
          border: 1px solid #e8e3da;
          border-radius: 8px;
          background: #fff;
          outline: none;
          font-size: 13px;
          color: #253c33;
          font-family: inherit;
        }

        .inventory-search {
          padding-left: 42px;
        }

        .inventory-search:focus,
        .inventory-filter:focus,
        .inventory-form input:focus,
        .inventory-form select:focus {
          border-color: #477c69;
          box-shadow: 0 0 0 3px rgba(46,111,115,.09);
        }

        .inventory-filter {
          max-width: 190px;
          cursor: pointer;
        }

        .inventory-table-container {
          overflow-x: auto;
          border: 1px solid #eeeae3;
          border-radius: 10px;
        }

        .inventory-table {
          width: 100%;
          min-width: 750px;
          border-collapse: collapse;
        }

        .inventory-table th {
          padding: 15px 17px;
          background: #f6f4ef;
          color: #7b8981;
          text-align: left;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .inventory-table td {
          padding: 17px;
          border-bottom: 1px solid #f0eee8;
          font-size: 12px;
          color: #66736c;
        }

        .inventory-table tbody tr {
          transition: .2s;
        }

        .inventory-table tbody tr:hover {
          background: #fbfaf7;
        }

        .inventory-table tbody tr:last-child td {
          border-bottom: none;
        }

        .inventory-product {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 150px;
        }

        .inventory-product-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #eaf0eb;
          color: #285b48;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          flex-shrink: 0;
        }

        .inventory-product strong {
          display: block;
          color: #1c3d31;
          font-size: 12px;
        }

        .inventory-category {
          display: inline-block;
          padding: 7px 11px;
          border-radius: 20px;
          background: #f2f0e9;
          color: #64746a;
          font-size: 10px;
          font-weight: 700;
        }

        .inventory-quantity {
          color: #173f35;
          font-weight: 700;
          white-space: nowrap;
        }

        .inventory-minimum {
          color: #89948e;
          white-space: nowrap;
        }

        .inventory-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .inventory-status.good {
          background: #eaf3eb;
          color: #34724a;
        }

        .inventory-status.low {
          background: #f9ece8;
          color: #b45c4b;
        }

        .inventory-actions {
          display: flex;
          gap: 7px;
        }

        .inventory-action-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          transition: .2s;
        }

        .inventory-edit {
          background: #edf2ed;
          color: #285b48;
        }

        .inventory-edit:hover {
          background: #dce9dd;
        }

        .inventory-delete {
          background: #f9ece8;
          color: #b45c4b;
        }

        .inventory-delete:hover {
          background: #f3dcd5;
        }

        .inventory-empty {
          text-align: center;
          padding: 45px 15px !important;
          color: #9aa29c !important;
        }

        .inventory-empty svg {
          font-size: 27px;
          margin-bottom: 9px;
        }

        .inventory-overlay {
          position: fixed;
          inset: 0;
          background: rgba(7,22,18,.72);
          backdrop-filter: blur(5px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 1000;
        }

        .inventory-modal {
          background: #fff;
          width: 100%;
          max-width: 510px;
          border-radius: 15px;
          padding: 29px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 70px rgba(0,0,0,.2);
        }

        .inventory-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .inventory-modal-header span {
          color: #b18c50;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .inventory-modal-header h2 {
          margin: 7px 0 0;
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          font-weight: 600;
        }

        .inventory-close {
          border: none;
          background: #f3f1eb;
          color: #53645a;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .inventory-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .inventory-form label {
          display: grid;
          gap: 8px;
          color: #56675d;
          font-size: 11px;
          font-weight: 700;
        }

        .inventory-form input,
        .inventory-form select {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #e7e2d9;
          border-radius: 7px;
          outline: none;
          font-size: 12px;
          font-family: inherit;
          background: #fff;
          color: #263d32;
        }

        .inventory-form .full-width {
          grid-column: 1 / -1;
        }

        .inventory-form-error {
          grid-column: 1 / -1;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #b34e40;
          background: #fff0ed;
          border-radius: 7px;
          padding: 11px;
          font-size: 12px;
        }

        .inventory-modal-actions {
          grid-column: 1 / -1;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 9px;
          padding-top: 17px;
          border-top: 1px solid #eeeae3;
        }

        .inventory-cancel,
        .inventory-save {
          border: none;
          border-radius: 7px;
          padding: 12px 18px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          font-family: inherit;
        }

        .inventory-cancel {
          background: #f0eee8;
          color: #526157;
        }

        .inventory-save {
          background: #173f35;
          color: white;
        }

        .inventory-save:hover {
          background: #28634f;
        }

        .inventory-delete-modal {
          max-width: 410px;
          text-align: center;
        }

        .inventory-delete-icon {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: #f9ece8;
          color: #b45c4b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          margin: 0 auto 16px;
        }

        .inventory-delete-modal h2 {
          color: #173f35;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          margin: 0 0 10px;
        }

        .inventory-delete-modal p {
          color: #829087;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .inventory-delete-modal .inventory-modal-actions {
          justify-content: center;
        }

        .inventory-delete-confirm {
          background: #b45c4b;
          color: white;
        }

        @media (max-width: 850px) {
          .inventory-page {
            padding: 20px;
          }

          .inventory-hero {
            padding: 28px;
          }

          .inventory-stats {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .inventory-hero {
            flex-direction: column;
            align-items: flex-start;
          }

          .inventory-hero h1 {
            font-size: 30px;
          }

          .inventory-stats {
            grid-template-columns: 1fr;
          }

          .inventory-toolbar {
            flex-direction: column;
          }

          .inventory-filter {
            max-width: none;
          }

          .inventory-section {
            padding: 15px;
          }

          .inventory-form {
            grid-template-columns: 1fr;
          }

          .inventory-form .full-width {
            grid-column: auto;
          }

          .inventory-modal {
            padding: 21px;
          }
        }
      `}</style>

      <div className="inventory-hero">
        <div className="inventory-hero-content">
          <div className="inventory-eyebrow">TapResto · Management</div>
          <h1>Stock & Inventory</h1>
          <p>
            Keep track of your ingredients, monitor stock levels
            and manage your restaurant supplies.
          </p>
        </div>

        <button className="inventory-add-btn" onClick={openAddForm}>
          <FiPlus />
          Add Product
        </button>
      </div>

      <div className="inventory-stats">
        <div className="inventory-stat">
          <div className="inventory-stat-icon">
            <FiPackage />
          </div>
          <div>
            <span>Total Products</span>
            <strong>{totalProducts}</strong>
          </div>
        </div>

        <div className="inventory-stat">
          <div className="inventory-stat-icon">
            <FiAlertTriangle />
          </div>
          <div>
            <span>Low Stock Alerts</span>
            <strong>{lowStock}</strong>
          </div>
        </div>

        <div className="inventory-stat">
          <div className="inventory-stat-icon">
            <FiLayers />
          </div>
          <div>
            <span>Total Quantity</span>
            <strong>{totalQuantity.toLocaleString("fr-FR")}</strong>
          </div>
        </div>
      </div>

      <div className="inventory-section">
        <div className="inventory-section-heading">
          <div>
            <h2>Inventory Overview</h2>
            <p>Manage your restaurant products and stock levels</p>
          </div>
          <span className="inventory-count">
            {filteredInventory.length} Products
          </span>
        </div>

        <div className="inventory-toolbar">
          <div className="inventory-search-box">
            <FiSearch />
            <input
              className="inventory-search"
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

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
                    <td>
                      <div className="inventory-product">
                        <div className="inventory-product-icon">
                          <FiBox />
                        </div>
                        <strong>{item.name}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="inventory-category">
                        {item.category}
                      </span>
                    </td>

                    <td className="inventory-quantity">
                      {item.quantity} {item.unit}
                    </td>

                    <td className="inventory-minimum">
                      {item.minimum} {item.unit}
                    </td>

                    <td>
                      <span
                        className={`inventory-status ${
                          getStockStatus(item) === "Low Stock" ? "low" : "good"
                        }`}
                      >
                        {getStockStatus(item) === "Low Stock" ? (
                          <FiAlertTriangle />
                        ) : (
                          <FiCheckCircle />
                        )}
                        {getStockStatus(item)}
                      </span>
                    </td>

                    <td>
                      <div className="inventory-actions">
                        <button
                          className="inventory-action-btn inventory-edit"
                          onClick={() => openEditForm(item)}
                          title="Edit product"
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          className="inventory-action-btn inventory-delete"
                          onClick={() => setItemToDelete(item)}
                          title="Delete product"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="inventory-empty">
                    <FiPackage />
                    <div>No products found.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="inventory-overlay" onClick={closeForm}>
          <div
            className="inventory-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inventory-modal-header">
              <div>
                <span>TapResto · Stock</span>
                <h2>
                  {editingItem ? "Edit Product" : "New Product"}
                </h2>
              </div>

              <button className="inventory-close" onClick={closeForm}>
                <FiX />
              </button>
            </div>

            <form className="inventory-form" onSubmit={handleSubmit}>
              <label className="full-width">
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

              {error && (
                <div className="inventory-form-error">
                  <FiAlertCircle />
                  {error}
                </div>
              )}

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
        <div
          className="inventory-overlay"
          onClick={() => setItemToDelete(null)}
        >
          <div
            className="inventory-modal inventory-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inventory-delete-icon">
              <FiTrash2 />
            </div>

            <h2>Remove Product?</h2>

            <p>
              Are you sure you want to remove{" "}
              <strong>{itemToDelete.name}</strong> from your inventory?
              This action cannot be undone.
            </p>

            <div className="inventory-modal-actions">
              <button
                className="inventory-cancel"
                onClick={() => setItemToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="inventory-cancel inventory-delete-confirm"
                onClick={handleDelete}
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
