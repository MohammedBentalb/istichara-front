import { Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <>
      <style>{`
        .footer {
          background: #1a0a0a;
          color: white;
          padding: 2.5rem 0 1.25rem;
        }
        
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2.5rem;
          margin-bottom: 1.75rem;
        }
        
        .footer-section h3 {
          font-size: 1.1rem;
          margin-bottom: 0.875rem;
          color: #dc8686;
          font-weight: 600;
        }
        
        .footer-links {
          list-style: none;
          padding: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.625rem;
        }
        
        .footer-links a {
          color: #d1d5db;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s;
        }
        
        .footer-links a:hover {
          color: white;
        }
        
        .footer-bottom {
          text-align: center;
          padding-top: 1.75rem;
          border-top: 1px solid #3f1f1f;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        
        .social-links {
          display: flex;
          gap: 0.75rem;
          margin-top: 0.875rem;
        }
        
        .social-icon {
          width: 36px;
          height: 36px;
          background: #2d1515;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 0.875rem;
          transition: background 0.3s;
        }
        
        .social-icon:hover {
          background: #7c1d1d;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>LegalConnect</h3>
              <p
                style={{
                  color: "#d1d5db",
                  lineHeight: "1.6",
                  fontSize: "0.9rem",
                }}
              >
                Connecting clients with the best legal professionals. Your
                trusted partner in legal consultations.
              </p>
              <div className="social-links">
                <div className="social-icon">f</div>
                <div className="social-icon">t</div>
                <div className="social-icon">in</div>
              </div>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li>
                  <a href="#services">Our Services</a>
                </li>
                <li>
                  <a href="#lawyers">Find Lawyers</a>
                </li>
                <li>
                  <a href="#about">About Us</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Legal Areas</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Corporate Law</a>
                </li>
                <li>
                  <a href="#">Family Law</a>
                </li>
                <li>
                  <a href="#">Criminal Defense</a>
                </li>
                <li>
                  <a href="#">Intellectual Property</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Contact Us</h3>
              <ul className="footer-links">
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#d1d5db",
                    fontSize: "0.9rem",
                  }}
                >
                  <Phone size={14} /> +1 (555) 123-4567
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#d1d5db",
                    fontSize: "0.9rem",
                  }}
                >
                  <Mail size={14} /> info@legalconnect.com
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 LegalConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
