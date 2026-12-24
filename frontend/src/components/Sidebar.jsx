import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <nav>
      <h2>HomeCare</h2>
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/appliances">My Appliances</NavLink>
      <NavLink to="/history">Service History</NavLink>
      <NavLink to="/reminders">Reminders</NavLink>
      <NavLink to="/settings">Settings</NavLink>
      <button onClick={() => { localStorage.clear(); window.location.hash = "/"; }}>Log out</button>
    </nav>
  );
}
