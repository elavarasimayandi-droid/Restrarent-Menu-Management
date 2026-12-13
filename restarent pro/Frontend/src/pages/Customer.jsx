import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CustomerForm from "../components/CustomerForm";

const rupees = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

function Customers() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const loadItems = async () => {
    try {
      const { data } = await api.get("/menu-items");
      setItems(data);
      setError("");
    } catch {
      setError("Could not load the menu. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSave = async (item) => {
    try {
      if (editing) {
        await api.put(`/menu-items/${editing.id}`, item);
      } else {
        await api.post("/menu-items", item);
      }
      setEditing(null);
      await loadItems();
      return true;
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only admins can change the menu."
          : "Could not save the item. Try again."
      );
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this menu item?")) return;
    try {
      await api.delete(`/menu-items/${id}`);
      await loadItems();
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only admins can change the menu."
          : "Could not delete the item. Try again."
      );
    }
  };

  const categories = useMemo(
    () => [...new Set(items.map((i) => i.category).filter(Boolean))].sort(),
    [items]
  );

  const grouped = useMemo(() => {
    const q = search.trim().toLowerCase();
    const map = {};
    items
      .filter((i) => activeCategory === "All" || i.category === activeCategory)
      .filter((i) => !q || i.name?.toLowerCase().includes(q))
      .forEach((i) => {
        const key = i.category || "Other";
        (map[key] = map[key] || []).push(i);
      });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [items, search, activeCategory]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Our menu</h2>
          <p className="count">
            {items.length} {items.length === 1 ? "item" : "items"} in {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"}
          </p>
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search dishes"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search dishes"
        />
      </div>

      {error && <p className="error" style={{ marginBottom: 20 }}>{error}</p>}

      {categories.length > 0 && (
        <div className="chips">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${activeCategory === c ? "active" : ""}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className={`menu-layout ${isAdmin ? "with-admin" : ""}`}>
        <div>
          {loading ? (
            <p className="empty">Loading the menu...</p>
          ) : grouped.length === 0 ? (
            <div className="empty">
              <strong>{items.length === 0 ? "The menu is empty" : "No dishes match"}</strong>
              {items.length === 0
                ? isAdmin
                  ? "Add your first item using the form."
                  : "Check back soon for new dishes."
                : "Try a different search or category."}
            </div>
          ) : (
            <div className="menu-columns">
              {grouped.map(([category, list]) => (
                <section className="menu-section" key={category}>
                  <h3>
                    {category} <small>{list.length}</small>
                  </h3>
                  {list.map((item) => (
                    <div className="menu-row" key={item.id}>
                      <div className="row-line">
                        <span className="name">{item.name}</span>
                        <span className="dots" />
                        <span className="price">{rupees(item.price)}</span>
                      </div>
                      {isAdmin && (
                        <div className="row-actions">
                          <button className="secondary small" onClick={() => setEditing(item)}>
                            Edit
                          </button>
                          <button className="danger small" onClick={() => handleDelete(item.id)}>
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              ))}
            </div>
          )}
        </div>

        {isAdmin && (
          <CustomerForm
            key={editing?.id ?? "new"}
            initial={editing}
            categories={categories}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        )}
      </div>
    </div>
  );
}

export default Customers;
