import { useState } from "react";
import { ArrowRight, Check, Copy, Link2, LoaderCircle } from "lucide-react";
import { urlAPI, getErrorMessage } from "../services/api";

export default function UrlForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult("");
    setCopied(false);
    if (!/^https?:\/\//i.test(url.trim())) {
      setError("Please include http:// or https:// at the beginning of the URL.");
      return;
    }
    try {
      setLoading(true);
      const { data } = await urlAPI.shorten(url.trim());
      const shortUrl = data.short_url || `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/${data.short_code}`;
      setResult(shortUrl);
      setUrl("");
      onCreated?.();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not copy automatically. Please select and copy the link.");
    }
  }

  return (
    <div className="shortener-card">
      <form onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="long-url">Paste your long URL</label>
        <div className="url-input-wrap">
          <Link2 size={19} />
          <input id="long-url" type="url" placeholder="https://example.com/my/very/long/link" value={url}
            onChange={(e) => setUrl(e.target.value)} required />
          <button className="button shorten-button" type="submit" disabled={loading}>
            {loading ? <LoaderCircle className="spin" size={18} /> : <>Shorten link <ArrowRight size={17} /></>}
          </button>
        </div>
      </form>
      {error && <p className="form-error">{error}</p>}
      {result && <div className="result-box">
        <div><span className="result-label">Your shortened link is ready</span><a href={result} target="_blank" rel="noreferrer">{result}</a></div>
        <button className="copy-button" onClick={copyResult}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Copied" : "Copy"}</button>
      </div>}
      <p className="privacy-note">Free to use · Fast redirects · Simple link analytics</p>
    </div>
  );
}
