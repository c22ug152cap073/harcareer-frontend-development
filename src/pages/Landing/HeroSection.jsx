import {
  FaRegIdBadge,
  FaChalkboardTeacher,
  FaArrowRight,
  FaPlayCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-text">EMPOWERING WOMEN, BUILDING FUTURES</span>
          </div>

          <h1 className="hero-title">
            Restart Your Career
            <br />
            with <span className="highlight-text">Confidence</span>
          </h1>

          <p className="hero-subtitle">
            Discover your strengths, explore the right career path,
            and get personalized guidance to restart your professional journey.
          </p>

          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => navigate("/register")}
            >
              Start Assessment <FaArrowRight className="btn-icon" />
            </button>
            <button className="btn-secondary">
              <FaPlayCircle className="btn-icon-outline" /> Learn More
            </button>
          </div>

          <div className="hero-social-proof">
            <div className="avatars">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="avatar-circle"
              />
              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                alt="user"
                className="avatar-circle"
              />
              <img
                src="https://randomuser.me/api/portraits/women/65.jpg"
                alt="user"
                className="avatar-circle"
              />
              <img
                src="https://randomuser.me/api/portraits/women/72.jpg"
                alt="user"
                className="avatar-circle"
              />
            </div>
            <div className="proof-text">
              <strong>Trusted by 10,000+ women</strong>
              <br />
              to restart their careers
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>

          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
            alt="Professional Woman"
            className="main-hero-img"
          />

          <div className="floating-card card-1">
            <div className="icon-wrapper teal">
              <FaRegIdBadge />
            </div>
            <div className="card-text">
              <h4>Personalized Assessment</h4>
              <p>AI-powered assessment tailored for you</p>
            </div>
          </div>

          <div className="floating-card card-2">
            <div className="icon-wrapper orange">
              <FaChalkboardTeacher />
            </div>
            <div className="card-text">
              <h4>Expert Guidance</h4>
              <p>Get guidance from career experts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}