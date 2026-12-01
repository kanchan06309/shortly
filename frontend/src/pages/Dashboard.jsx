import { useEffect, useMemo, useState } from "react";
import { Activity, Link2, MousePointerClick, Plus, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import UrlForm from "../components/UrlForm";
import StatsCard from "../components/StatsCard";
import UrlTable from "../components/UrlTable";
import Footer from "../components/Footer";
import { urlAPI, getErrorMessage } from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [analytics, setAnalytics] = useState(null);

  async function loadUrls() {
    setError("");
    try {
      const { data } = await urlAPI.list();
      setUrls(Array.isArray(data) ? data : data.urls || data.items || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("shortly_token");
        navigate("/login");
      } else setError(getErrorMessage(err));
    } finally { setLoading(false); }
  }

  useEffect(() => { loadUrls(); }, []);

  const totalClicks = useMemo(() => urls.reduce((sum, item) => sum + Number(item.clicks ?? item.total_clicks ?? 0), 0), [urls]);
  const activeCount = urls.filter(item => item.is_active !== false).length;

  async function deleteUrl(code) {
    if (!window.confirm(`Delete the short link "${code}"?`)) return;
    try { await urlAPI.remove(code); setUrls(current => current.filter(item => item.short_code !== code)); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  async function showAnalytics(item) {
    try {
      const { data } = await urlAPI.analytics(item.short_code);
      setAnalytics({ ...data, short_code: item.short_code });
    } catch (err) { setError(getErrorMessage(err)); }
  }

  return <div className="dashboard-page"><Navbar dashboard /><main className="dashboard-main">
    <div className="dashboard-heading"><div><div className="section-eyebrow">YOUR WORKSPACE</div><h1>Link dashboard</h1><p>Manage your shortened links and track their performance.</p></div><button className="button" onClick={() => setShowForm(v => !v)}><Plus size={18} /> Create link</button></div>
    <div className="stats-grid">
      <StatsCard label="Total links" value={urls.length} icon={Link2} note="All your shortened links" />
      <StatsCard label="Total clicks" value={totalClicks.toLocaleString()} icon={MousePointerClick} note="Across all your links" />
      <StatsCard label="Active links" value={activeCount} icon={Activity} note="Currently available" />
    </div>
    {showForm && <section className="dashboard-create"><div className="panel-heading"><div><h2>Create a short link</h2><p>Paste a destination URL below.</p></div><button className="icon-button" onClick={() => setShowForm(false)}>×</button></div><UrlForm onCreated={() => { loadUrls(); setShowForm(false); }} /></section>}
    <section className="links-panel">
      <div className="panel-heading"><div><h2>Your links</h2><p>A list of links you've created.</p></div><button className="refresh-button" onClick={loadUrls}><RefreshCw size={15} /> Refresh</button></div>
      {error && <p className="form-error panel-error">{error}</p>}
      {loading ? <div className="loading-state">Loading your links…</div> : <UrlTable urls={urls} onDelete={deleteUrl} onAnalytics={showAnalytics} />}
    </section>
    {analytics && <div className="modal-backdrop" onClick={() => setAnalytics(null)}><section className="analytics-modal" onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={() => setAnalytics(null)}>×</button><div className="section-eyebrow">LINK PERFORMANCE</div><h2>Analytics: {analytics.short_code}</h2>
      <div className="analytics-total"><MousePointerClick size={20} /><div><strong>{analytics.total_clicks ?? analytics.clicks ?? 0}</strong><span>Total clicks</span></div></div>
      <p className="analytics-hint">Detailed daily and referrer analytics can be displayed here when your analytics API returns that data.</p>
    </section></div>}
  </main><Footer /></div>;
}
