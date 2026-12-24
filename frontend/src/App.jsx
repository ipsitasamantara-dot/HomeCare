import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Welcome from "./pages/Welcome.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Appliances from "./pages/Appliances.jsx";
import ServiceHistory from "./pages/ServiceHistory.jsx";
import Reminders from "./pages/Reminders.jsx";
import Settings from "./pages/Settings.jsx";

export default function App() {
  const { pathname } = useLocation();
  if (pathname === "/") return <Welcome />; // no sidebar on the first screen
  if (!localStorage.getItem("token")) return <Navigate to="/" />;

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/appliances" element={<Appliances />} />
          <Route path="/history" element={<ServiceHistory />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
