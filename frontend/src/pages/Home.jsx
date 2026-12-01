import { ArrowRight, BarChart3, Gauge, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import UrlForm from "../components/UrlForm";
import Footer from "../components/Footer";

const features = [
  { icon: Zap, title: "Quick redirects", text: "Turn long, messy URLs into clean links in seconds." },
  { icon: BarChart3, title: "Useful insights", text: "Understand clicks and see how your links perform." },
  { icon: ShieldCheck, title: "Reliable links", text: "Keep your links organised and easy to manage." }
];

export default function Home() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-badge"><Sparkles size={14} /> A simpler way to share links</div>
          <h1>Shorten links.<br /><span>Make an impact.</span></h1>
          <p className="hero-copy">Long URLs are a thing of the past. Create short, memorable links and keep track of every click.</p>
          <UrlForm />
          <div className="hero-caption"><span className="caption-dot" /> Simple. Fast. Ready to share.</div>
          <div className="hero-decoration decoration-one" /><div className="hero-decoration decoration-two" />
        </section>
        <section className="features-section" id="features">
          <div className="section-eyebrow">WHY SHORTLY</div>
          <h2>Everything you need.<br /><span>Nothing you don't.</span></h2>
          <p className="section-copy">A clean, straightforward way to manage the links you share.</p>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
          <div className="cta-panel"><div><div className="section-eyebrow">YOUR LINKS, UNDER CONTROL</div><h2>Ready to make links <span>work harder?</span></h2></div><Link to="/register" className="button">Create your account <ArrowRight size={17} /></Link></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
