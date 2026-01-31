import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"/>
                <path d="M9 22V12H15V22"/>
              </svg>
              <span>FurniHome</span>
            </Link>
            <p className="footer-tagline">Discover high-quality furniture for every room in your home.</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Shop</h4>
              <Link to="/?category=sofas">Living Room</Link>
              <Link to="/?category=beds">Bedroom</Link>
              <Link to="/?category=tables">Dining</Link>
              <Link to="/?category=accessories">Accessories</Link>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <Link to="/stores">Store Locator</Link>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-column">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Shipping Info</a>
              <a href="#">Returns</a>
              <a href="#">Track Order</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 FurniHome. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
