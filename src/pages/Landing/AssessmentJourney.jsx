import {
  FaUserPlus,
  FaClipboardCheck,
  FaUserTie,
  FaGift,
  FaRocket,
} from "react-icons/fa";

export default function AssessmentJourney() {
  const steps = [
    {
      icon: <FaUserPlus />,
      title: "1. Register",
      desc: "Create your profile in just a few simple steps.",
    },
    {
      icon: <FaClipboardCheck />,
      title: "2. Take Assessment",
      desc: "Complete the assessment to evaluate your skills and interests.",
    },
    {
      icon: <FaUserTie />,
      title: "3. Expert Review",
      desc: "Our experts analyze your results and profile.",
    },
    {
      icon: <FaGift />,
      title: "4. Get Recommendation",
      desc: "Receive personalized career recommendations and learning path.",
    },
    {
      icon: <FaRocket />,
      title: "5. Start Your Journey",
      desc: "Begin your career journey with confidence and our support.",
    },
  ];

  return (
    <section className="assessment-journey-section">
      <div className="container">
        <h2 className="section-title">Your Journey with HerCareer</h2>
        <div className="journey-timeline">
          {steps.map((step, idx) => (
            <div className="journey-step" key={idx}>
              <div className="step-icon-wrapper">{step.icon}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {idx < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
