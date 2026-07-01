import { useNavigate } from "react-router-dom";
import { FaCheck, FaHome, FaUserGraduate, FaCompass, FaQuoteLeft } from "react-icons/fa";
import "./Success.css";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      {/* Decorative Background Glows */}
      <div className="success-bg-glow success-bg-glow-1"></div>
      <div className="success-bg-glow success-bg-glow-2"></div>
      
      <div className="success-container">
        <div className="success-card">
          {/* Top Gradient Accent Bar */}
          <div className="success-card-accent"></div>
          
          {/* Animated Success Checkmark */}
          <div className="success-icon-container">
            <div className="success-icon-ring-outer"></div>
            <div className="success-icon-ring-inner"></div>
            <div className="success-icon-wrapper">
              <FaCheck className="success-icon" />
            </div>
          </div>

          <h1 className="success-title">
            Assessment Completed!
          </h1>
          <p className="success-subtitle">
            Thank you for completing the <span className="highlight-text">HerCareer 2.0</span> assessment.
          </p>

          {/* Next Steps / Process Cards */}
          <div className="success-steps-container">
            <h2 className="steps-title">What happens next?</h2>
            <div className="steps-grid">
              <div className="step-card">
                <div className="step-icon-box">
                  <FaUserGraduate className="step-icon" />
                </div>
                <div className="step-content">
                  <h3>Counselling Review</h3>
                  <p>Our counselling team will carefully review your responses to understand your strengths and aspirations.</p>
                </div>
              </div>
              
              <div className="step-card">
                <div className="step-icon-box">
                  <FaCompass className="step-icon" />
                </div>
                <div className="step-content">
                  <h3>Personalised Path</h3>
                  <p>We will identify the learning and career path that best matches your interests and skills.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inspirational Quote Card */}
          <div className="success-quote-card">
            <FaQuoteLeft className="quote-icon" />
            <div className="quote-text-wrapper">
              <p className="quote-text">
                Restarting your career takes courage, determination, and belief in yourself. 
                Remember, every expert was once a beginner, and every comeback starts with a decision to begin again.
              </p>
              <p className="quote-author">— HerCareer Team</p>
            </div>
          </div>

          <p className="success-closing-note">
            We're excited to be part of your journey.
          </p>

          {/* Actions */}
          <div className="success-actions">
            <button
              className="btn-primary-gradient"
              onClick={() => navigate("/")}
            >
              <FaHome className="success-actions-icon" /> Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
