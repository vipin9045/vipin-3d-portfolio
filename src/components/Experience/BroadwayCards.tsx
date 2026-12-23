import { useState, useEffect } from "react";
import {
  FaDesktop,
  FaChartBar,
  FaDatabase,
  FaBug,
  FaTimes,
} from "react-icons/fa";
import "./BroadwayCards.css";

const cards = [
  {
    title: "Office Experience",
    icon: <FaDesktop />,
    description: "Explore my workspace and daily responsibilities.",
    action: "Explore workspace",
  },
  {
    title: "Booking Analysis",
    icon: <FaChartBar />,
    description: "Analyze booking trends using Excel, Python and Power BI.",
    action: "View dashboard",
  },
  {
    title: "Data Validation",
    icon: <FaDatabase />,
    description: "Verify booking records and WordPress backend data.",
    action: "Explore validation",
  },
  {
    title: "Issue Reporting",
    icon: <FaBug />,
    description: "Identify discrepancies and track issue resolution.",
    action: "View analysis",
  },
];

export default function BroadwayCards() {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (active !== 0) return;

    function handleMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;

      const frame =
        document.querySelector<HTMLIFrameElement>(".bw-modal iframe");

      if (
        frame &&
        event.source === frame.contentWindow &&
        event.data === "broadway-office-complete"
      ) {
        setActive(null);
      }
    }

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [active]);

  return (
    <div className="bw-section">
      <div className="bw-project-heading">
        <span>PROJECT</span>
        <h3>Premier Tickets</h3>
        <p>Online Event & Ticket Booking Platform</p>
      </div>

      <div className="bw-grid">
        {cards.map((card, index) => (
          <button
            key={card.title}
            type="button"
            className="bw-card"
            onClick={() => setActive(index)}
          >
            <span className="bw-icon">{card.icon}</span>
            <strong>{card.title}</strong>
            <p>{card.description}</p>
            <span className="bw-action">{card.action} &rarr;</span>
          </button>
        ))}
      </div>

      {active !== null && (
        <dialog
          className="bw-modal"
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          aria-label={cards[active].title}
          onClose={() => setActive(null)}
        >
          <button
            type="button"
            className="bw-close"
            aria-label="Close experience"
            onClick={() => setActive(null)}
          >
            <FaTimes />
          </button>

          {active === 0 ? (
            <iframe
              src="/Broadway-Office.html"
              title="Broadway Office Experience"
              allowFullScreen
            />
          ) : active === 1 ? (
            <iframe
              src="/Broadway-Experience.html"
              title="Premier Tickets Booking Analysis"
              allowFullScreen
            />
          ) : active === 2 ? (
            <iframe
              src="/Broadway-Experience.html?section=validation"
              title="Premier Tickets Data Validation"
              allowFullScreen
            />
          ) : active === 3 ? (
            <iframe
              src="/Broadway-Experience.html?section=issues"
              title="Premier Tickets Issue Reporting"
              allowFullScreen
            />
          ) : (
            <div className="bw-detail">
              <span className="bw-icon">{cards[active].icon}</span>
              <h2>{cards[active].title}</h2>
              <p>{cards[active].description}</p>
            </div>
          )}
        </dialog>
      )}
    </div>
  );
}
