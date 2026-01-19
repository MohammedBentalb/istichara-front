import { Scale } from "lucide-react";

const Header = () => {
  return (
    <>
      <style>{`
        .header {
          background: linear-gradient(135deg, #7c1d1d 0%, #991b1b 100%);
          padding: 0.75rem 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        
        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        
        .nav a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          transition: opacity 0.3s;
        }
        
        .nav a:hover {
          opacity: 0.8;
        }
        
        .nav-btn {
          background: white;
          color: #7c1d1d;
          padding: 0.4rem 1.25rem;
          border-radius: 0.375rem;
          border: none;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .nav-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
      `}</style>

      <header className="header">
        <div className="header-container">
          <div className="logo">
            <Scale size={24} />
            <span>LegalConnect</span>
          </div>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#lawyers">Find Lawyers</a>
            <a href="#about">About</a>
            <button className="nav-btn">Sign In</button>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;