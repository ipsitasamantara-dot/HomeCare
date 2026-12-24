import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api.js";

export default function Welcome() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function start(url) {
    setError("");
    try {
      const data = await api(url, "POST", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  function submit(e) {
    e.preventDefault();
    start(isSignup ? "/auth/signup" : "/auth/login");
  }

  return (
    <div className="hero">
      <div className="intro">
        <h1>🏠 HomeCare</h1>
        <h2>Smart Care for Every Appliance.</h2>
        <p>Never forget a service date again.</p>
        <p>🔧 Track appliances</p>
        <p>📋 Manage service history</p>
        <p>⏰ See what is due</p>
      </div>
      <form className="auth" onSubmit={submit}>
      <button type="button" className="demo" onClick={() => start("/auth/demo")}>✨ Try the Demo</button>
      <p>or use your own account</p>
      <h3>{isSignup ? "Sign up" : "Log in"}</h3>
      {isSignup && <input name="name" placeholder="Name" value={form.name} onChange={change} required />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Password (6 or more)" value={form.password} onChange={change} minLength="6" required />
      {error && <p className="error">{error}</p>}
      <button>{isSignup ? "Create account" : "Log in"}</button>
      <button type="button" className="light" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
        {isSignup ? "I already have an account" : "New user? Sign up"}
      </button>
      </form>
    </div>
  );
}
