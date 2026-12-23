import { useState } from "react";

const shifts = [
  { day: "Mon", ofd: 200, delivered: 180, address: 9, delay: 7 },
  { day: "Tue", ofd: 250, delivered: 235, address: 6, delay: 5 },
  { day: "Wed", ofd: 300, delivered: 288, address: 3, delay: 7 },
];
const checks: Record<string, [string,string,string,string]> = {
  "Booking Data Review": ["Seat count", "2 seats booked", "1 seat recorded", "Flag the mismatch and recheck the booking reference."],
  "User Data Validation": ["User reference", "User U-42", "User U-24", "Check the linked user in WordPress before changing any record."],
  "Data Quality Checks": ["Duplicate check", "One booking per ID", "Two rows for PT-08", "Compare timestamps and payment references before marking a duplicate."],
  "Backend Records": ["Show time", "6:30 PM", "6:00 PM", "Check the event configuration against the approved schedule."],
  "Error Reporting": ["Booking status", "Confirmed", "Pending", "Log expected and actual results, share steps with the developer and retest."],
  "Pre-release Verification": ["Booking workflow", "Confirmation shown", "Blank confirmation page", "Repeat the booking flow after the fix and verify the saved record."],
};
const css = `
.vk-demo{--ink:#61ffcb;background:#031512;color:#effffa;border:1px solid #ffffff26;border-radius:18px;margin:22px auto 0;padding:clamp(12px,3vw,26px);width:100%;max-width:660px;box-sizing:border-box;text-align:left;font:500 15px/1.5 system-ui,sans-serif;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.vk-demo.ticket{--ink:#67dfff;background:#041827}
.vk-demo .vd-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.vk-demo small{color:var(--ink);font:700 11px/1.6 system-ui;letter-spacing:1.4px;text-transform:uppercase;display:block}
.vk-demo button{background:transparent;color:inherit;border:1px solid #ffffff40;border-radius:10px;padding:8px 12px;min-height:44px;cursor:pointer;font:600 14px system-ui}
.vk-demo button[aria-pressed=true]{background:var(--ink);color:#03201d}
.vk-demo button:focus-visible{outline:2px solid white;outline-offset:2px}
.vk-demo .vd-main{margin:16px 0;font-size:clamp(19px,4vw,28px);font-weight:750;line-height:1.25}
.vk-demo .vd-line{margin-top:14px}
.vk-demo .vd-track{height:8px;background:#ffffff16;border-radius:10px;margin-top:6px;overflow:hidden}
.vk-demo .vd-track i{display:block;height:100%;background:linear-gradient(90deg,#00aa80,var(--ink));transform-origin:left;animation:vdGrow .55s ease-out}
.vk-demo .vd-note{margin-top:18px;padding:12px;background:#ffffff09;border-left:3px solid var(--ink);color:#d3e8e7}
.vk-demo .vd-cell{padding:10px 0;border-bottom:1px solid #ffffff22}
@keyframes vdGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){.vk-demo .vd-track i{animation:none}}
`;

export default function ActivityDashboard({ title }: { title: string }) {
  const [day, setDay] = useState(0);
  const [fixed, setFixed] = useState(false);
  const check = checks[title];
  const s = shifts[day];
  const pending = s.ofd - s.delivered;
  const rate = Math.round(100 * s.delivered / s.ofd);
  const rca = title === "Root Cause Analysis";
  const trend = title === "Performance Tracking";
  const mis = title === "Daily MIS Reporting";
  const rows: [string, number][] = rca
    ? [["Address mismatch", s.address], ["Operational delay", s.delay], ["Other", pending-s.address-s.delay]]
    : trend ? shifts.map(d => [d.day, Math.round(100*d.delivered/d.ofd)] as [string,number])
    : [["Delivered", s.delivered], ["Pending", pending]];
  const total = rca ? pending : trend ? 100 : s.ofd;
  return (
    <div className={check ? "vk-demo ticket" : "vk-demo"}>
      <style>{css}</style>
      <div className="vd-row">
        <small>{check ? "Premier Tickets · Demo record" : "Last mile · Sample data"}</small>
        {!check && !trend && <div className="vd-row">
          {shifts.map((d,i) => <button key={d.day} type="button" aria-pressed={day===i}
            onClick={() => setDay(i)}>{d.day}</button>)}
        </div>}
      </div>
      {check ? <>
        <div aria-live="polite">
          <div className="vd-main">{check[0]} · {fixed ? "Matched" : "Needs review"}</div>
          <div className="vd-cell"><small>Expected</small>{check[1]}</div>
          <div className="vd-cell"><small>Backend</small>{fixed ? check[1] : check[2]}</div>
          <div className="vd-note">{fixed ? "Retest passed in this example. The two values now match." : check[3]}</div>
        </div>
        <div className="vd-line"><button type="button" onClick={()=>setFixed(!fixed)}>
          {fixed ? "Reset example" : "Simulate fix & retest"}
        </button></div>
      </> : <div aria-live="polite">
        <div className="vd-main">{trend ? "Delivery rate by day" : rca ? pending+" pending deliveries" :
          mis ? s.day+" · End-of-day report" : rate+"% delivered"}</div>
        {!trend && !rca && <div className="vd-cell vd-row">Out for delivery <b>{s.ofd}</b></div>}
        {rows.map(([label,n]) => <div key={s.day+label} className="vd-line">
          <div className="vd-row">{label}<b>{n}{trend ? "%" : ""}</b></div>
          {!mis && <div className="vd-track" aria-hidden="true"><i style={{width:(100*n/total)+"%"}} /></div>}
        </div>)}
        <div className="vd-note">{trend ? "Delivery rate rose from 90% to 96%, a gain of 6 percentage points." :
          rca ? (s.address > s.delay ? "Top issue: address mismatch. Verify addresses before the next dispatch." : "Top issue: operational delay. Review dispatch timing and route assignments.") :
          mis ? "Delivery rate: "+rate+"%. Reconciled: "+s.delivered+" + "+pending+" = "+s.ofd+" shipments." :
          "Delivered ÷ out for delivery = "+s.delivered+" ÷ "+s.ofd+" = "+rate+"%."}</div>
      </div>}
    </div>
  );
}
