import './Navbar.css';
import { FaUserGraduate, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <FaUserGraduate className="logo-icon" />
          HerCareer <span className="logo-version">2.0</span>
        </div>
        <ul className="nav-menu">
          <li className="nav-item"><a href="/" className="nav-link active">Home</a></li>
          <li className="nav-item"><a href="/about" className="nav-link">About Us</a></li>
          <li className="nav-item"><a href="/assessment" className="nav-link">Assessment</a></li>
          <li className="nav-item"><a href="/career-paths" className="nav-link">Career Paths</a></li>
          <li className="nav-item"><a href="/contact" className="nav-link">Contact</a></li>
        </ul>
        <div className="navbar-actions">
          <button className="btn-primary" onClick={() => navigate('/register')}>
            Start Assessment <FaArrowRight className="btn-icon" />
          </button>
        </div>
      </div>
    </nav>
  );
}
