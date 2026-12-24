import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { api, showDate } from "../services/api.js";

const empty = { applianceId: "", serviceDate: "", provider: "", cost: "", description: "" };

export default function ServiceHistory() {
  // The Reminders page can send us an appliance id
  const { state } = useLocation();
  const [services, setServices] = useState([]);
  const [appliances, setAppliances] = useState([]);
  const [form, setForm] = useState({ ...empty, applianceId: state?.applianceId || "" });
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    try {
      setServices(await api("/services"));
      setAppliances(await api("/appliances"));
    } catch (err) {
      setMessage(err.message);
    }
  }
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      // A form with _id is an old record being edited
      if (form._id) await api("/services/" + form._id, "PUT", form);
      else await api("/services", "POST", form);
      setForm(empty);
      setMessage("Saved successfully");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this record?")) return;
    try {
      await api("/services/" + id, "DELETE");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  const shown = services.filter((s) => (s.applianceId?.name || "").toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h1>Service History</h1>
      <form className="card" onSubmit={submit}>
        <h3>{form._id ? "Edit" : "Add"} Service Record</h3>
        <label>Appliance
          <select name="applianceId" value={form.applianceId} onChange={change} required>
            <option value="">Select</option>
            {appliances.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
          </select>
        </label>
        <label>Service date<input type="date" name="serviceDate" value={form.serviceDate} onChange={change} required /></label>
        <label>Provider<input name="provider" value={form.provider} onChange={change} /></label>
        <label>Cost<input type="number" name="cost" min="0" value={form.cost} onChange={change} /></label>
        <label>Work done<textarea name="description" value={form.description} onChange={change} required /></label>
        <button>Save</button>
        <button type="button" className="light" onClick={() => setForm(empty)}>Clear</button>
      </form>
      {message && <p><b>{message}</b></p>}
      <input placeholder="Search by appliance" value={search} onChange={(e) => setSearch(e.target.value)} />
      {shown.length === 0 && <p>No records.</p>}
      <div className="table">
        <table>
          <thead>
            <tr><th>Appliance</th><th>Date</th><th>Provider</th><th>Cost</th><th>Work</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s._id}>
                <td>{s.applianceId?.name}</td>
                <td>{showDate(s.serviceDate)}</td>
                <td>{s.provider}</td>
                <td>{s.cost != null ? "₹ " + s.cost : ""}</td>
                <td>{s.description}</td>
                <td>
                  <button onClick={() => setForm({ ...empty, ...s, applianceId: s.applianceId?._id || "", serviceDate: s.serviceDate.slice(0, 10), cost: s.cost ?? "" })}>Edit</button>
                  <button className="light" onClick={() => remove(s._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
