import { useState } from "react";
import { api, showDate } from "../services/api.js";

const empty = { name: "", category: "", brand: "", model: "", purchaseDate: "", lastServiceDate: "", intervalMonths: 6, notes: "" };
export const categories = ["Kitchen", "Laundry", "Cooling", "Water Purification", "Other"];

// Preview only. The backend calculates the real value.
function preview(date, months) {
  if (!date || months < 1) return "-";
  const next = new Date(date);
  const day = next.getUTCDate();
  next.setUTCMonth(next.getUTCMonth() + Number(months));
  if (next.getUTCDate() !== day) next.setUTCDate(0);
  return showDate(next);
}

export default function ApplianceForm({ appliance, onSaved, onCancel }) {
  const [form, setForm] = useState(
    appliance
      ? { ...empty, ...appliance, purchaseDate: appliance.purchaseDate?.slice(0, 10) || "", lastServiceDate: appliance.lastServiceDate.slice(0, 10) }
      : empty
  );
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      if (appliance) await api("/appliances/" + appliance._id, "PUT", form);
      else await api("/appliances", "POST", form);
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form className="card" onSubmit={submit}>
      <h3>{appliance ? "Edit" : "Add"} Appliance</h3>
      <label>Name<input name="name" value={form.name} onChange={change} required /></label>
      <label>Category
        <select name="category" value={form.category} onChange={change} required>
          <option value="">Select</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Brand<input name="brand" value={form.brand} onChange={change} required /></label>
      <label>Model<input name="model" value={form.model} onChange={change} /></label>
      <label>Purchase date<input type="date" name="purchaseDate" max={today} value={form.purchaseDate} onChange={change} /></label>
      <label>Last service date<input type="date" name="lastServiceDate" max={today} value={form.lastServiceDate} onChange={change} required /></label>
      <label>Interval (months)<input type="number" name="intervalMonths" min="1" max="120" value={form.intervalMonths} onChange={change} required /></label>
      <label>Notes<textarea name="notes" value={form.notes} onChange={change} /></label>
      <p>Next service: <b>{preview(form.lastServiceDate, form.intervalMonths)}</b></p>
      {error && <p className="error">{error}</p>}
      <button>Save</button>
      <button type="button" className="light" onClick={onCancel}>Cancel</button>
    </form>
  );
}
