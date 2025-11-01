import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logofinal.jpg';

const Navbar = () => {
  return (
    <nav>
      <div className="nav-container">
        <div className="logo">
          <Link to="/" className="logo-link">
            <img src={logo} alt="LumberLand Logo" className="logo-image" />
            <span className="logo-text">LumberLand</span>
          </Link>
        </div>

        <div className="nav-links-container">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#map">Map</a></li>
          </ul>
        </div>

        <div className="nav-actions">
          <div className="social-links">
            <a href="https://www.facebook.com/share/18ozRnRpCv/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="social-link facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com/lumberlandmv?igsh=MWJkbnBlcmk2aHNiOQ==" target="_blank" rel="noopener noreferrer" className="social-link instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.tiktok.com/@lumberlandmv?_t=ZS-90vh8460Q1C&_r=1" target="_blank" rel="noopener noreferrer" className="social-link tiktok">
              <i className="fab fa-tiktok"></i>
            </a>
            <a href="mailto:Sales@lumberland.mv" className="social-link email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;