import {
  FaSearch,
  FaRoute,
  FaBookOpen,
  FaHandsHelping,
} from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaSearch />,
      color: "teal",
      title: "Discover Your Strengths",
      desc: "Identify your skills, interests, and potential with our scientifically designed assessment.",
    },
    {
      icon: <FaRoute />,
      color: "orange",
      title: "Explore Right Careers",
      desc: "Explore career paths that match your strengths and passion in high-growth domains.",
    },
    {
      icon: <FaBookOpen />,
      color: "teal",
      title: "Learn In-Demand Skills",
      desc: "Access industry-relevant courses and resources to upskill and stay ahead.",
    },
    {
      icon: <FaHandsHelping />,
      color: "orange",
      title: "Get Expert Support",
      desc: "Receive continuous support from our career counselors and mentors.",
    },
  ];

  return (
    <section className="features-strip-section">
      <div className="container">
        <div className="features-strip">
          {features.map((f, idx) => (
            <div className="feature-item" key={idx}>
              <div className={`feature-icon-circle ${f.color}`}>{f.icon}</div>
              <div className="feature-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
