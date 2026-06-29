import "./Registration.css";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaBullseye,
  FaUserTie,
  FaGraduationCap,
  FaArrowRight,
  FaArrowLeft,
  FaLock,
  FaChartBar,
  FaLightbulb,
  FaUserGraduate,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar/Navbar";

const Registration = () => {
  const navigate = useNavigate();

  return (
    <div className="registration-page">
      <Navbar />

      <div className="registration-container">
        {/* LEFT SIDE — Info Panel */}
        <div className="registration-left">
          <h1 className="reg-heading">
            Begin Your
            <br />
            <span className="reg-heading-highlight">Career Journey</span>
          </h1>

          <div className="reg-divider"></div>

          <p className="reg-subtext">
            Take the first step towards a confident comeback. Let's build a
            future that empowers you.
          </p>

          <div className="reg-feature-list">
            <div className="reg-feature-item">
              <div className="reg-feature-icon teal">
                <FaBullseye />
              </div>
              <div>
                <h4>Discover Your Strengths</h4>
                <p>
                  AI-powered assessment to identify your skills and potential.
                </p>
              </div>
            </div>

            <div className="reg-feature-item">
              <div className="reg-feature-icon orange">
                <FaUserTie />
              </div>
              <div>
                <h4>Personalized Guidance</h4>
                <p>Get career recommendations tailored just for you.</p>
              </div>
            </div>

            <div className="reg-feature-item">
              <div className="reg-feature-icon amber">
                <FaGraduationCap />
              </div>
              <div>
                <h4>Expert Support</h4>
                <p>Connect with experts and get mentored at every step.</p>
              </div>
            </div>
          </div>

          {/* Decorative floating icons */}
          <div className="reg-floating-icons">
            <div className="float-icon fi-1">
              <FaChartBar />
            </div>
            <div className="float-icon fi-2">
              <FaEnvelope />
            </div>
            <div className="float-icon fi-3">
              <FaLightbulb />
            </div>
          </div>

          {/* Hero image */}
          <div className="reg-hero-image">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop"
              alt="Professional woman"
            />
          </div>
        </div>

        {/* RIGHT SIDE — Form Card */}
        <div className="registration-right">
          <div className="registration-card">
            <div className="profile-icon-circle">
              <FaUser />
            </div>

            <h2>Create Your Profile</h2>
            <p className="card-subtitle">
              Please enter your details to get started with the assessment.
            </p>

            <form>
              <div className="form-field">
                <label>
                  Full Name <span className="required">*</span>
                </label>
                <div className="input-box">
                  <FaUser className="input-icon" />
                  <input type="text" placeholder="Enter your full name" />
                </div>
              </div>

              <div className="form-field">
                <label>
                  Email Address <span className="required">*</span>
                </label>
                <div className="input-box">
                  <FaEnvelope className="input-icon" />
                  <input type="email" placeholder="Enter your email address" />
                </div>
              </div>

              <div className="form-field">
                <label>
                  Mobile Number <span className="required">*</span>
                </label>
                <div className="input-box">
                  <FaPhoneAlt className="input-icon" />
                  <input
                    type="tel"
                    placeholder="Enter your 10-digit mobile number"
                  />
                </div>
              </div>

              <div className="checkbox-row">
                <input type="checkbox" id="consent" />
                <label htmlFor="consent">
                  I agree that my assessment responses may be reviewed by the{" "}
                  <span className="brand-link">HerCareer</span> counselling
                  team.
                </label>
              </div>

              <button className="register-btn" type="submit">
                Begin Assessment <FaArrowRight />
              </button>

              <div className="secure-note">
                <FaLock />
                <span>Your information is safe and secure with us.</span>
              </div>
            </form>

            <div className="login-link">
              Already have an account?{" "}
              <a href="/login">Login here</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;