import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { MedicalProvider } from './context/MedicalContext';
import Navigation from './components/Navigation';
import BurgerMenu from './components/BurgerMenu';
import WelcomeModal from './components/WelcomeModal';
import SplashScreen from './components/SplashScreen';
import DemoDataLoader from './components/DemoDataLoader';
import Home from './pages/Home';
import EmergencyMode from './pages/EmergencyMode';
import EmergencyPublic from './pages/EmergencyPublic';
import MedicalProfile from './pages/MedicalProfile';
import SymptomTracker from './pages/SymptomTracker';
import Reminders from './pages/Reminders';
import CrisisHistory from './pages/CrisisHistory';
import ExportPDF from './pages/ExportPDF';
import Appointment from './pages/Appointment';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './App.css';

// Composant pour la navbar avec gestion de l'état actif
function MainNav() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="main-nav">
      <div className="nav-brand">
        <Link to="/">Jali Care</Link>
      </div>
      <BurgerMenu />
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${isActive('/') ? 'active' : ''}`}
        >
          Accueil
        </Link>
        <Link 
          to="/urgence" 
          className={`nav-link emergency ${isActive('/urgence') ? 'active' : ''}`}
        >
          Urgence
        </Link>
        <Link 
          to="/profil" 
          className={`nav-link ${isActive('/profil') ? 'active' : ''}`}
        >
          Profil
        </Link>
        <Link 
          to="/symptomes" 
          className={`nav-link ${isActive('/symptomes') ? 'active' : ''}`}
        >
          Symptômes
        </Link>
        <Link 
          to="/rappels" 
          className={`nav-link ${isActive('/rappels') ? 'active' : ''}`}
        >
          Rappels
        </Link>
        <Link 
          to="/export" 
          className={`nav-link ${isActive('/export') ? 'active' : ''}`}
        >
          Export
        </Link>
      </div>
    </nav>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    // Vérifier si c'est la première visite
    const hasSeenSplash = localStorage.getItem('hasSeenSplash');
    if (hasSeenSplash) {
      setShowSplash(false);
      setIsFirstVisit(false);
    }
  }, []);

  const handleSplashFinish = () => {
    localStorage.setItem('hasSeenSplash', 'true');
    setShowSplash(false);
  };

  if (showSplash && isFirstVisit) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <MedicalProvider>
      <Router>
        <div className="app">
          {/* Welcome Modal */}
          <WelcomeModal />
          
          <MainNav />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/connexion" element={<Login />} />
              <Route path="/inscription" element={<Signup />} />
              <Route path="/urgence" element={<EmergencyMode />} />
              <Route path="/urgence-public/:profileId" element={<EmergencyPublic />} />
              <Route path="/profil" element={<MedicalProfile />} />
              <Route path="/symptomes" element={<SymptomTracker />} />
              <Route path="/rappels" element={<Reminders />} />
              <Route path="/appointment" element={<Appointment />} />
              <Route path="/historique" element={<CrisisHistory />} />
              <Route path="/export" element={<ExportPDF />} />
            </Routes>
          </main>

          <footer className="main-footer">
            <p>© 2026 Jali Care - Dossier médical d'urgence</p>
            <p className="footer-disclaimer">
              Cette application ne remplace pas un avis médical professionnel
            </p>
          </footer>

          {/* Navigation mobile */}
          <Navigation />
          
          {/* Bouton de chargement des données de démo */}
          <DemoDataLoader />
        </div>
      </Router>
    </MedicalProvider>
  );
}

export default App;
