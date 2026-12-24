import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, showDate } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  // Runs once when the page opens
  useEffect(() => {
    api("/dashboard").then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading...</p>;

  const stats = [["Total", data.total], ["Up to Date", data.upToDate], ["Due Soon", data.dueSoon], ["Overdue", data.overdue]];

  return (
    <>
      <h1>Dashboard</h1>
      <p>Welcome back! Here is your home at a glance.</p>
      <Link className="button" to="/appliances">Add Appliance</Link>
      <div className="grid">
        {stats.map(([label, value]) => (
          <div className="card" key={label}>{label}<h2>{value}</h2></div>
        ))}
      </div>
      <h3>Upcoming maintenance</h3>
      {data.upcoming.length === 0 && <p>No appliances yet.</p>}
      {data.upcoming.map((a) => (
        <div className="card" key={a._id}>
          {a.name}: {showDate(a.nextServiceDate)} <StatusBadge status={a.status} />
        </div>
      ))}
      <h3>Recently added</h3>
      {data.recent.map((a) => <div className="card" key={a._id}>{a.name} ({a.brand})</div>)}
    </>
  );
}
