import { useEffect, useState } from 'react';
import './SplashScreen.css';

function SplashScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Démarrer l'animation de disparition après 2.5 secondes
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    // Terminer complètement après 3 secondes
    const finishTimer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="splash-logo">
          <div className="logo-circle">
            <span className="logo-icon">🏥</span>
          </div>
          <div className="logo-pulse"></div>
        </div>
        
        <h1 className="splash-title">Jali Care</h1>
        <p className="splash-subtitle">Votre dossier médical d'urgence</p>
        
        <div className="splash-loader">
          <div className="loader-bar"></div>
        </div>
        
        <div className="splash-footer">
          <p className="splash-tagline">🚨 Sécurisez votre santé</p>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
