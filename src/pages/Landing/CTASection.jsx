import { FaRocket, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="cta-banner-section">
      <div className="container">
        <div className="cta-banner-card">
          <div className="cta-content">
            <div className="cta-icon">
              <FaRocket />
            </div>
            <div className="cta-text">
              <h2>Ready to Restart Your Career?</h2>
              <p>Take the first step today and build the future you deserve.</p>
            </div>
          </div>
          <button
            className="btn-white"
            onClick={() => navigate("/register")}
          >
            Start Assessment Now <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
