import { useNavigate } from "react-router-dom";
import {
  FaRegUser,
  FaRegEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaLock,
  FaSeedling,
} from "react-icons/fa";
import { useState } from "react";
import "./Registration.css";
import { registerUser } from "../../services/userService";
import CareerWoman from "../../assets/images/career-woman.png";

const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    phone: "",
    role: "3",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser(formData);

      console.log("Registration Success:", response);

      alert("Registration Successful!");

      navigate("/assessment");
    } catch (error) {
      console.error("Registration Error:", error);

      alert("Registration Failed");
    }
  };

  return (
    <div className="reg-page-new">
      {/* Background Shapes */}

      <div className="bg-shape bg-top-left"></div>
      <div className="bg-shape bg-bottom-right"></div>

      {/* ================= HEADER ================= */}

      <header className="reg-top-header">
        <div className="header-text-content">
          <div className="reg-logo-icon-top">
            <FaSeedling />
          </div>

          <h1 className="reg-logo-new">
            Her<span className="logo-orange">Career</span>
            <span className="logo-version-new"> 2.0</span>
          </h1>

          <div className="reg-divider-text">
            <span className="line"></span>

            <span className="diamond">◆</span>

            <span className="text">
              Discover the part of you
            </span>

            <span className="diamond">◆</span>

            <span className="line"></span>
          </div>
        </div>
      </header>

      {/* ================= FORM ================= */}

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

            <form onSubmit={handleSubmit}>
              {/* Name */}

              <div className="field-new">
                <label>
                  Full Name <span className="req">*</span>
                </label>

                <div className="input-wrap-new">
                  <FaRegUser className="field-icon-new" />

                  <input
                    type="text"
                    name="first_name"
                    placeholder="Enter your full name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Email */}

              <div className="field-new">
                <label>
                  Email Address <span className="req">*</span>
                </label>

                <div className="input-wrap-new">
                  <FaRegEnvelope className="field-icon-new" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Phone */}

              <div className="field-new">
                <label>
                  Mobile Number <span className="req">*</span>
                </label>

                <div className="input-wrap-new">
                  <FaPhoneAlt className="field-icon-new" />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>

              {/* Consent */}

              <label className="consent-new">
                <input type="checkbox" required />

                <span>
                  I agree that my responses may be reviewed by the{" "}
                  <strong className="teal-strong">
                    HerCareer
                  </strong>{" "}
                  counselling team.
                </span>
              </label>

              <button
                type="submit"
                className="submit-btn-new"
              >
                Register & Start Assessment

                <FaArrowRight />
              </button>
            </form>

            <p className="secure-line-new">
              <FaLock />
              Your information is safe with us.
            </p>
          </div>
        </div>
      </div>

      {/* ================= BANNER ================= */}

      <section className="reg-banner-full">
        <div className="reg-banner-content">

          <div className="banner-image">
            <img
              src={CareerWoman}
              alt="Career Woman"
            />
          </div>

          <div className="banner-text">

            <div className="banner-quote-icon">“</div>

            <h3>
              Every new beginning starts with one brave
              decision.
              <br />
              Today, you've chosen to believe in
              yourself again.
            </h3>

            <p className="banner-subtext">
              Your journey matters. Your comeback is
              powerful.
            </p>

            <div className="banner-divider-bottom">
              <span></span>

              <span className="diamond">◆</span>

              <span></span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="reg-footer-simple">
        © HerCareer 2.0. All Rights Reserved.
      </footer>
    </div>
  );
};

export default Registration;