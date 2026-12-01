import { ArrowUpRight } from "lucide-react";

export default function StatsCard({ label, value, icon: Icon, note }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={19} /></span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-note"><ArrowUpRight size={14} /> {note}</div>
    </article>
  );
}
