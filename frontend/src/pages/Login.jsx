import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2, LoaderCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import { authAPI, getErrorMessage } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await authAPI.login(form);
      localStorage.setItem("shortly_token", data.access_token);
      localStorage.setItem("shortly_user", form.email);
      navigate("/dashboard");
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }

  return <div className="auth-page"><Navbar /><main className="auth-main"><div className="auth-card">
    <div className="auth-logo"><Link2 size={22} /></div><h1>Welcome back</h1><p className="auth-subtitle">Log in to manage your shortened links.</p>
    <form onSubmit={submit} className="auth-form">
      <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label>
      <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" required /></label>
      {error && <p className="form-error">{error}</p>}
      <button className="button auth-submit" disabled={loading}>{loading ? <LoaderCircle className="spin" /> : "Log in"}</button>
    </form>
    <p className="auth-switch">Don't have an account? <Link to="/register">Create one</Link></p>
  </div></main></div>;
}
