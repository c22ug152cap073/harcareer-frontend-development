import { useNavigate } from "react-router-dom";
import { FaRegUser, FaRegEnvelope, FaPhoneAlt, FaArrowRight, FaLock, FaSeedling } from "react-icons/fa";
import "./Registration.css";

const Registration = () => {
  const navigate = useNavigate();

  return (
    <div className="reg-page-new">
      {/* Decorative Background Elements */}
      <div className="bg-shape bg-top-left"></div>
      <div className="bg-shape bg-bottom-right"></div>
      
      {/* Dot Grids */}
      <div className="bg-dots dots-top-left"></div>
      <div className="bg-dots dots-top-right"></div>

      {/* Header with Logo & Tagline */}
      <header className="reg-top-header">
        <div className="reg-logo-icon-top">
          <FaSeedling />
        </div>
        <h1 className="reg-logo-new">
          <span className="logo-teal">HerCareer</span> <span className="logo-version-new">2.0</span>
        </h1>
        <div className="reg-divider-text">
          <span className="line"></span>
          <span className="diamond">◆</span>
          <span className="text">Discover the part of you</span>
          <span className="diamond">◆</span>
          <span className="line"></span>
        </div>
      </header>

      <div className="reg-content-wrapper">

        <div className="reg-card-container">
          <div className="reg-card-new">
            <div className="reg-avatar-icon">
              <FaRegUser />
            </div>
            
            <h2>Create Your Account</h2>
            <p className="reg-card-sub-new">
              Fill in your details to begin your assessment journey.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/assessment");
              }}
            >
              <div className="field-new">
                <label htmlFor="reg-name">
                  Full Name <span className="req">*</span>
                </label>
                <div className="input-wrap-new">
                  <FaRegUser className="field-icon-new" />
                  <input
                    type="text"
                    id="reg-name"
                    placeholder="e.g. Priya Sharma"
                    required
                  />
                </div>
              </div>

              <div className="field-new">
                <label htmlFor="reg-email">
                  Email Address <span className="req">*</span>
                </label>
                <div className="input-wrap-new">
                  <FaRegEnvelope className="field-icon-new" />
                  <input
                    type="email"
                    id="reg-email"
                    placeholder="priya@example.com"
                    required
                  />
                </div>
              </div>

              <div className="field-new">
                <label htmlFor="reg-phone">
                  Mobile Number <span className="req">*</span>
                </label>
                <div className="input-wrap-new">
                  <FaPhoneAlt className="field-icon-new" />
                  <input
                    type="tel"
                    id="reg-phone"
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>

              <label className="consent-new">
                <input type="checkbox" required />
                <span>
                  I agree that my responses may be reviewed by the <strong className="teal-strong">HerCareer</strong> counselling team.
                </span>
              </label>

              <button type="submit" className="submit-btn-new">
                Register & Start Assessment <FaArrowRight />
              </button>
            </form>

            <p className="secure-line-new">
              <FaLock /> Your information is safe with us.
            </p>
          </div>
        </div>
      </div>

      <div className="reg-banner-full">
        <div className="reg-banner-content">
          <div className="banner-quote-icon">“</div>
          <h3>Every new beginning starts with one brave decision.<br/>Today, you've chosen to believe in yourself again.".</h3>
          <p className="banner-subtext">Your journey matters. Your comeback is powerful.</p>
          <div className="banner-divider-bottom">
            <span></span>
            <span className="diamond">◆</span>
            <span></span>
          </div>
        </div>
      </div>

      <footer className="reg-footer-simple">
        © 2025 HerCareer 2.0. All rights reserved.
      </footer>
    </div>
  );
};

export default Registration;