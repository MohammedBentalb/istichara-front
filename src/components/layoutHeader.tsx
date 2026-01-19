import { useState, useEffect } from "react";
import { LogOut, User, Menu, X, Scale } from "lucide-react";
import "../styles/header.css";
import useAuth from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};


export default function LayoutHeader() {
  const { user, setUser } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate(); 

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
      setIsLoggingOut(true);

      try {
        const token = localStorage.getItem("token");

        // Call backend logout endpoint
        await fetch("http://localhost:8080/api/auth/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          credentials: "include",
        });
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        navigate("/");
      }
    }
  };

  return (
    <header className="header">
      <nav className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo-link">
          <Scale size={28} className="logo-icon" />
          <span className="logo-text">Justice Connect</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links desktop-nav">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          <Link to="/avocats" className="nav-link">
            Avocats
          </Link>
          <Link to="/huissiers" className="nav-link">
            Huissiers
          </Link>

          {user && (
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Auth Section */}
        <div className="auth-section desktop-nav">
          {user ? (
            <div className="user-section">
              <div className="user-info">
                <User size={18} className="user-icon" />
                <span className="user-name">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="btn-logout"
              >
                <LogOut size={16} />
                {isLoggingOut ? "Déconnexion..." : "Déconnexion"}
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth/login" className="btn-login">
                Se connecter
              </Link>
              <Link to="/auth/register" className="btn-register">
                S'inscrire
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <Link
            to="/"
            className="mobile-nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Accueil
          </Link>
          <Link
            to="/avocats"
            className="mobile-nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Avocats
          </Link>
          <Link
            to="/huissiers"
            className="mobile-nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Huissiers
          </Link>

          {user && (
            <Link
              to="/dashboard"
              className="mobile-nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}

          {user ? (
            <div className="mobile-user-section">
              <div className="mobile-user-info">
                <User size={18} />
                <span>{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="mobile-btn-logout"
              >
                <LogOut size={16} />
                {isLoggingOut ? "Déconnexion..." : "Déconnexion"}
              </button>
            </div>
          ) : (
            <div className="mobile-auth-buttons">
              <Link
                to="/login"
                className="mobile-btn-login"
                onClick={() => setIsMenuOpen(false)}
              >
                Se connecter
              </Link>
              <Link
                to="/register"
                className="mobile-btn-register"
                onClick={() => setIsMenuOpen(false)}
              >
                S'inscrire
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
