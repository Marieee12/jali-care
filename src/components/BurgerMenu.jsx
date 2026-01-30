import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './BurgerMenu.css';

function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('burger-open');
    } else {
      document.body.classList.remove('burger-open');
    }
    
    return () => {
      document.body.classList.remove('burger-open');
    };
  }, [isOpen]);

  // Fermer le menu lors du changement de route
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    closeMenu();
    navigate('/connexion');
  };

  const isActive = (path) => location.pathname === path;

  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');

  return (
    <>
      {/* Bouton Burger */}
      <button 
        className={`burger-button ${isOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="burger-overlay" onClick={closeMenu}></div>
      )}

      {/* Menu latéral */}
      <nav className={`burger-menu ${isOpen ? 'open' : ''}`}>
        <div className="burger-header">
          <h2>🏥 Jali Care</h2>
          {currentUser && (
            <div className="burger-user-info">
              <div className="burger-user-avatar">
                {currentUser.firstName?.[0]}{currentUser.lastName?.[0]}
              </div>
              <div className="burger-user-details">
                <p className="burger-user-name">
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p className="burger-user-role">
                  {currentUser.role === 'patient' ? '👤 Patient' : 
                   currentUser.role === 'proche' ? '👨‍👩‍👧 Proche' : 
                   '⚕️ Professionnel'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="burger-links">
          <Link 
            to="/" 
            className={`burger-link ${isActive('/') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">🏠</span>
            <span>Accueil</span>
          </Link>

          <Link 
            to="/profil" 
            className={`burger-link ${isActive('/profil') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">👤</span>
            <span>Profil Médical</span>
          </Link>

          <Link 
            to="/urgence" 
            className={`burger-link emergency ${isActive('/urgence') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">🚨</span>
            <span>Mode Urgence</span>
          </Link>

          <Link 
            to="/symptomes" 
            className={`burger-link ${isActive('/symptomes') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">📊</span>
            <span>Suivi Symptômes</span>
          </Link>

          <Link 
            to="/rappels" 
            className={`burger-link ${isActive('/rappels') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">⏰</span>
            <span>Rappels</span>
          </Link>

          <Link 
            to="/rendez-vous" 
            className={`burger-link ${isActive('/rendez-vous') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">📅</span>
            <span>Rendez-vous</span>
          </Link>

          <Link 
            to="/historique-crises" 
            className={`burger-link ${isActive('/historique-crises') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">📋</span>
            <span>Historique Crises</span>
          </Link>

          <Link 
            to="/export-pdf" 
            className={`burger-link ${isActive('/export-pdf') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="burger-icon">📄</span>
            <span>Export PDF</span>
          </Link>
        </div>

        <div className="burger-footer">
          {currentUser ? (
            <button className="burger-logout" onClick={handleLogout}>
              <span className="burger-icon">🚪</span>
              <span>Déconnexion</span>
            </button>
          ) : (
            <>
              <Link 
                to="/connexion" 
                className="burger-link"
                onClick={closeMenu}
              >
                <span className="burger-icon">🔐</span>
                <span>Connexion</span>
              </Link>
              <Link 
                to="/inscription" 
                className="burger-link"
                onClick={closeMenu}
              >
                <span className="burger-icon">📝</span>
                <span>Inscription</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default BurgerMenu;
