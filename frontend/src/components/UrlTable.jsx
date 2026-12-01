import { useState } from "react";
import { BarChart3, Check, Copy, ExternalLink, Trash2 } from "lucide-react";

function shortLink(item) {
  return item.short_url || `${import.meta.env.VITE_API_URL || "http://localhost:8000"}/${item.short_code}`;
}

export default function UrlTable({ urls, onDelete, onAnalytics }) {
  const [copied, setCopied] = useState("");
  async function copy(item) {
    await navigator.clipboard.writeText(shortLink(item));
    setCopied(item.short_code);
    setTimeout(() => setCopied(""), 1600);
  }

  if (!urls.length) return <div className="empty-state"><div className="empty-icon"><ExternalLink /></div><h3>No links yet</h3><p>Create your first short link to see it here.</p></div>;

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>LINK</th><th>SHORT LINK</th><th>CLICKS</th><th>CREATED</th><th>ACTIONS</th></tr></thead>
        <tbody>
          {urls.map((item) => (
            <tr key={item.id || item.short_code}>
              <td className="original-cell"><span title={item.original_url}>{item.original_url}</span></td>
              <td><a className="short-link" href={shortLink(item)} target="_blank" rel="noreferrer">{item.short_code}</a></td>
              <td><span className="click-count">{item.clicks ?? item.total_clicks ?? 0}</span></td>
              <td>{item.created_at ? new Date(item.created_at).toLocaleDateString() : "—"}</td>
              <td><div className="table-actions">
                <button title="Copy link" onClick={() => copy(item)}>{copied === item.short_code ? <Check size={16} /> : <Copy size={16} />}</button>
                <button title="Analytics" onClick={() => onAnalytics(item)}><BarChart3 size={16} /></button>
                <button title="Delete link" className="delete-action" onClick={() => onDelete(item.short_code)}><Trash2 size={16} /></button>
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
