import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: '🏠', label: 'Accueil', color: '#5B7FFF' },
    { path: '/rappels', icon: '📋', label: 'Calendrier', color: '#5B7FFF' },
    { path: '/symptomes', icon: '💬', label: 'Messages', color: '#5B7FFF' },
    { path: '/profil', icon: '⚙️', label: 'Réglages', color: '#5B7FFF' },
  ];
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
        >
          <div className={`nav-icon-wrapper ${isActive(item.path) ? 'active-icon' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
          </div>
          {isActive(item.path) && <span className="nav-label">{item.label}</span>}
        </Link>
      ))}
    </nav>
  );
}

export default Navigation;
