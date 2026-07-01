import './Navbar.css';
import { useState } from 'react';
import { FaUserGraduate, FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ hideNavItems = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e, path, id) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === '/') {
      if (id) {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `/#${id}`);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
      }
    } else {
      navigate(id ? `/#${id}` : '/');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={(e) => handleNavClick(e, '/', '')} style={{ cursor: 'pointer' }}>
          <FaUserGraduate className="logo-icon" />
          HerCareer <span className="logo-version">2.0</span>
        </div>

        {!hideNavItems && (
          <>
            <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>

            <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
              <li className="nav-item">
                <a href="/" onClick={(e) => handleNavClick(e, '/', '')} className={`nav-link ${location.pathname === '/' && !location.hash ? 'active' : ''}`}>Home</a>
              </li>

              <li className="nav-item mobile-only-action">
                <button className="btn-primary" onClick={() => { setIsOpen(false); navigate('/'); }}>
                  Start Assessment <FaArrowRight className="btn-icon" />
                </button>
              </li>
            </ul>

            <div className="navbar-actions desktop-only-action">
              <button className="btn-primary" onClick={() => navigate('/') }>
                Start Assessment <FaArrowRight className="btn-icon" />
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
