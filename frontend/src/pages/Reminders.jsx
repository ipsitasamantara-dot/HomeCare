import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, showDate } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Reminders() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api("/appliances")
      .then((data) => { setList(data); setMessage(""); })
      .catch((err) => setMessage(err.message));
  }, []);

  return (
    <>
      <h1>Maintenance Reminders</h1>
      {message && <p>{message}</p>}
      {["Overdue", "Due Soon", "Up to Date"].map((status) => (
        <section key={status}>
          <h3>{status === "Up to Date" ? "Upcoming (more than 30 days)" : status}</h3>
          {list.filter((a) => a.status === status).map((a) => (
            <div className="card" key={a._id}>
              <b>{a.name}</b> ({a.brand}) <StatusBadge status={a.status} />
              <p>Last: {showDate(a.lastServiceDate)} | Next: {showDate(a.nextServiceDate)}</p>
              <Link className="button" to="/history" state={{ applianceId: a._id }}>Record Service</Link>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
