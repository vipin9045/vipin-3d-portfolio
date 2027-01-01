import BroadwayCards from "./BroadwayCards";
import { shiftCards } from "./ShiftCards";
import ActivityDashboard from "./ActivityDashboard";
import { useState } from "react";

import {
  FaTruck,
  FaChartLine,
  FaSearch,
  FaFileAlt,
  FaCalendarCheck,
  FaUserCheck,
  FaDatabase,
  FaServer,
  FaBug,
  FaCheckCircle,
} from "react-icons/fa";

import "./Experience.css";

const companies = [
  {
    id: "flipkart",
    name: "Flipkart",
    role: "Team Leader | Last Mile Operations",
    logo: "/images/companies/flipkart.png",
    fallback: "F",
    project: "",
    projectLogo: "",
    location: "",
    joiningDate: "",
    leavingDate: "",

    activities: [
      {
        title: "Delivery Analysis",
        icon: <FaTruck />,
        description:
          "Reviewed daily shipment data, out-for-delivery records and pending deliveries to identify operational gaps.",
      },

      {
        title: "Performance Tracking",
        icon: <FaChartLine />,
        description:
          "Monitored delivery performance, team productivity and daily operational targets.",
      },

      {
        title: "Root Cause Analysis",
        icon: <FaSearch />,
        description:
          "Investigated unsuccessful deliveries, address mismatches and operational delays to identify corrective actions.",
      },

      {
        title: "Daily MIS Reporting",
        icon: <FaFileAlt />,
        description:
          "Prepared daily operational summaries and performance reports to support management decisions.",
      },
    ],
  },

  {
    id: "broadway",
    name: "Broadway Infotech Pvt. Ltd.",
    role: "Graduate Engineer Trainee",
    location: "Sector 68, Noida",
    logo: "/images/companies/broadway.png",
    fallback: "BI",
    project: "Premier Tickets",
    projectLogo: "/images/companies/premier-tickets.png",
    joiningDate: "",
    leavingDate: "",

    activities: [
      {
        title: "Booking Data Review",
        icon: <FaCalendarCheck />,
        description:
          "Reviewed booking records and backend information to identify inconsistencies in the Premier Tickets application.",
      },

      {
        title: "User Data Validation",
        icon: <FaUserCheck />,
        description:
          "Validated user information and associated backend records using the WordPress administration panel.",
      },

      {
        title: "Data Quality Checks",
        icon: <FaDatabase />,
        description:
          "Identified inaccurate or inconsistent records and documented issues for correction.",
      },

      {
        title: "Backend Records",
        icon: <FaServer />,
        description:
          "Maintained backend content, reviewed configurations and verified the accuracy of updated information.",
      },

      {
        title: "Error Reporting",
        icon: <FaBug />,
        description:
          "Documented data discrepancies and application issues, coordinated with developers and verified reported fixes.",
      },

      {
        title: "Pre-release Verification",
        icon: <FaCheckCircle />,
        description:
          "Verified data accuracy, booking workflows and newly developed features before production deployment.",
      },
    ],
  },
];

function CompanyLogo({
  src,
  name,
  fallback,
}: {
  src: string;
  name: string;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <span className="company-logo-fallback">{fallback}</span>
  ) : (
    <img
      src={src}
      alt={name}
      className="company-logo-image"
      onError={() => setFailed(true)}
    />
  );
}

function Experience() {
  const [activeActivity, setActiveActivity] = useState<string | null>(null);
  

  return (
    <section className="professional-experience">
      <h2 className="experience-heading">My Experience</h2>

      {companies.map((company) => (
        <article key={company.id} className={`company-card ${company.id}-card`}>
          <div className="company-header">
            <div className="company-identity">
              <div className="company-logo-box">
                <CompanyLogo
                  src={company.logo}
                  name={company.name}
                  fallback={company.fallback}
                />
              </div>

              <div className="company-information">
                <h3>{company.name}{company.id === "flipkart" ? <span className="shift-status current">Currently Working</span> : company.id === "broadway" ? <span className="shift-status past">Previous Experience</span> : null}</h3>{company.id === "flipkart" && !company.location && <span className="shift-location">Badaun, Uttar Pradesh</span>}

                <p>
                  {company.role}

                  {company.location && ` | ${company.location}`}
                </p>

                {company.joiningDate && (
                  <span className="company-duration">
                    {company.joiningDate}
                    {" — "}
                    {company.leavingDate || "Present"}
                  </span>
                )}
              </div>
            </div>

            {company.project && (
              <div className="company-project">
                <div className="project-logo-box">
                  <CompanyLogo
                    src={company.projectLogo}
                    name={company.project}
                    fallback="Premier Tickets"
                  />
                </div>

                <span>WordPress · Booking Data</span>
              </div>
            )}
          </div>

          
          {company.id === "broadway" ? (
  <BroadwayCards />
) : (
  <>
    {company.id === "flipkart" && (<div className="shift-links" ref={shiftCards} />)}
          <div className="company-activities">
                 {company.activities.map((activity, index) => {
              const activityId = `${company.id}-${index}`;

              const isActive = activeActivity === activityId;

              return (
                <button
                  type="button"
                  key={activityId}
                  className={`activity-button ${
                    isActive ? "activity-active" : ""
                  }`}
                  aria-expanded={isActive}
                  onClick={() =>
                    setActiveActivity(isActive ? null : activityId)
                  }
                >
                  <span className="activity-icon">{activity.icon}</span>

                  <span className="activity-title">{activity.title}</span>
                </button>
              );
            })}
          </div>

          {company.activities.map((activity, index) => {
            const activityId = `${company.id}-${index}`;

            if (activeActivity !== activityId) {
              return null;
            }

            return (
              <div key={activityId} className="activity-details">
                <button
                  type="button"
                  className="activity-close"
                  aria-label="Close activity details"
                  onClick={() => setActiveActivity(null)}
                >
                  ×
                </button>

                <div className="activity-detail-icon">{activity.icon}</div>

                <h4>{activity.title}</h4>

                <p>{activity.description}</p>
                <ActivityDashboard key={activityId} title={activity.title} />
              </div>
            );
          })}
        
  </>
)}</article>
      ))}
    </section>
  );
}

export default Experience;
