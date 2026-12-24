import { useEffect, useState } from "react";
import { api, showDate } from "../services/api.js";
import ApplianceForm, { categories } from "../components/ApplianceForm.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Appliances() {
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [editing, setEditing] = useState(null); // null = form closed
  const [message, setMessage] = useState("Loading...");

  function load() {
    api("/appliances")
      .then((data) => { setList(data); setMessage(""); })
      .catch((err) => setMessage(err.message));
  }
  useEffect(load, []);

  async function remove(id) {
    if (!window.confirm("Delete this appliance and its history?")) return;
    try {
      await api("/appliances/" + id, "DELETE");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  const shown = list.filter(
    (a) => a.name.toLowerCase().includes(search.toLowerCase()) && (!category || a.category === category)
  );

  return (
    <>
      <h1>My Appliances</h1>
      <button onClick={() => setEditing({})}>Add Appliance</button>
      {editing && (
        <ApplianceForm
          key={editing._id || "new"}
          appliance={editing._id ? editing : null}
          onCancel={() => setEditing(null)}
          onSaved={() => { setEditing(null); load(); window.alert("Saved successfully"); }}
        />
      )}
      <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      {message && <p>{message}</p>}
      {!message && shown.length === 0 && <p>No appliances found.</p>}
      <div className="grid">
        {shown.map((a) => (
          <div className="card" key={a._id}>
            <h3>{a.name}</h3>
            <p>{a.category} | {a.brand} {a.model}</p>
            <p>Last: {showDate(a.lastServiceDate)}</p>
            <p>Next: {showDate(a.nextServiceDate)}</p>
            <StatusBadge status={a.status} />
            <p>
              <button onClick={() => setEditing(a)}>Edit</button>
              <button className="light" onClick={() => remove(a._id)}>Delete</button>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
