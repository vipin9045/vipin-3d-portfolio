import { useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Boxes, Warehouse, ScanSearch } from "lucide-react";
import { SiReact, SiThreedotjs } from "react-icons/si";
import { ChartColumn } from "lucide-react";
import BackgroundGrid from "../components/background/BackgroundGrid";
import MatrixRain from "../components/background/MatrixRain";
import "./Projects.css";

const views = [
  { label: "Shipments", icon: Boxes, text: "Follow shipments from dispatch to delivery. Filter by date and status to find orders that still need attention." },
  { label: "Hub performance", icon: Warehouse, text: "Compare delivery volumes across hubs, then filter by agent to see where pending shipments are concentrated." },
  { label: "Delivery RCA", icon: ScanSearch, text: "Investigate failed deliveries and returns. Group exceptions by reason to identify recurring problems on the last mile." },
];

export default function Projects() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const [selected, select] = useState(0);
  return (
    <div className="pu">
      <div className="pu-rain" aria-hidden="true"><BackgroundGrid /><MatrixRain /></div>
      <header className="pu-nav">
        <Link className="pu-logo" to="/" aria-label="Vipin Kumar Singh home">VK<span>.</span></Link>
        <Link to="/" className="pu-back"><ArrowLeft size={17}/> Back to Home</Link>
      </header>
      <main className="pu-main">
        <h1>Project <span>Universe</span></h1>
        <article className="pu-feature"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" ||
              !window.matchMedia("(min-width:851px) and (hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
            const card = event.currentTarget;
            const box = card.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width - 0.5;
            const y = (event.clientY - box.top) / box.height - 0.5;
            card.style.setProperty("--pu-x", (-y * 6).toFixed(2) + "deg");
            card.style.setProperty("--pu-y", (x * 7).toFixed(2) + "deg");
          }}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty("--pu-x");
            currentTarget.style.removeProperty("--pu-y");
          }}
        >
          <div className="pu-hero">
            <div className="pu-copy">
              <div className="pu-type">Data analytics</div>
              <h2>Logistics Performance <span>Dashboard</span></h2>
              <p aria-live="polite" id="pu-description"><span key={selected} className="pu-fade">{views[selected].text}</span></p>
              <div className="pu-stack">
                <span><SiReact/> React</span>
                <span><SiThreedotjs/> Three.js</span>
                <span><ChartColumn/> Recharts</span>
              </div>
              <a className="pu-launch" href="/logistics-dashboard.html">Explore Dashboard <ArrowUpRight size={20}/></a>
            </div>
            <a className="pu-photo" href="/logistics-dashboard.html" aria-label="Open YRL logistics dashboard">
              <span className="pu-truck-scene"><img src="/yrl-truck-hero.jpg" alt="Blue Yadav Road Lines truck on a wet highway" width="515" height="340"/></span>
            </a>
          </div>
          <div className="pu-options" role="group" aria-label="Explore dashboard features">
            {views.map(({label, icon: Icon}, i) => (
              <button key={label} type="button" onClick={() => select(i)}
                aria-controls="pu-description" aria-pressed={selected === i}>
                <Icon size={21} aria-hidden="true"/>{label}
              </button>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}

