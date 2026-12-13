import { useState } from "react";

const emptyForm = {
  name: "",
  category: "",
  price: ""
};

function CustomerForm({ initial, categories = [], onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          category: initial.category,
          price: initial.price
        }
      : { ...emptyForm }
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ok = await onSave({
      ...form,
      price: Number(form.price)
    });

    if (ok && !initial) {
      setForm({ ...emptyForm });
    }
  };

  return (
    <form className="admin-panel" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit ${initial.name}` : "Add a menu item"}</h3>
      <p className="hint">
        {initial ? "Change the details and save." : "It appears on the menu right away."}
      </p>

      <label className="field">Item name
        <input
          name="name"
          placeholder="e.g. Masala dosa"
          value={form.name}
          onChange={handleChange}
          required
        />
      </label>

      <label className="field">Category
        <input
          name="category"
          list="category-list"
          placeholder="e.g. Breakfast"
          value={form.category}
          onChange={handleChange}
          required
        />
        <datalist id="category-list">
          {categories.map((c) => <option key={c} value={c} />)}
        </datalist>
      </label>

      <label className="field">Price (₹)
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="0"
          value={form.price}
          onChange={handleChange}
          required
        />
      </label>

      <div className="row">
        <button type="submit">{initial ? "Save changes" : "Add item"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default CustomerForm;
