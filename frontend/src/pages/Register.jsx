import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2, LoaderCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import { authAPI, getErrorMessage } from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      await authAPI.register(form);
      const { data } = await authAPI.login({ email: form.email, password: form.password });
      localStorage.setItem("shortly_token", data.access_token);
      localStorage.setItem("shortly_user", form.email);
      navigate("/dashboard");
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }

  return <div className="auth-page"><Navbar /><main className="auth-main"><div className="auth-card">
    <div className="auth-logo"><Link2 size={22} /></div><h1>Create your account</h1><p className="auth-subtitle">Start shortening and tracking your links.</p>
    <form onSubmit={submit} className="auth-form">
      <label>Username<input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Your name" required /></label>
      <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label>
      <label>Password<input type="password" minLength="8" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" required /></label>
      {error && <p className="form-error">{error}</p>}
      <button className="button auth-submit" disabled={loading}>{loading ? <LoaderCircle className="spin" /> : "Create account"}</button>
    </form>
    <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
  </div></main></div>;
}
