import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './WelcomeModal.css';

function WelcomeModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Vérifier si c'est la première visite
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
      setShow(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasVisited', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content welcome-modal">
        <div className="modal-header">
          <h2>🏥 Bienvenue sur Jali Care</h2>
        </div>
        
        <div className="modal-body">
          <p className="welcome-text">
            <strong>Votre dossier médical d'urgence personnel</strong>
          </p>
          
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">🚨</span>
              <div>
                <strong>Mode Urgence</strong>
                <p>Accès rapide à vos informations médicales critiques</p>
              </div>
            </div>
            
            <div className="feature-item">
              <span className="feature-icon">👤</span>
              <div>
                <strong>Profil Médical</strong>
                <p>Gérez vos maladies, traitements et allergies</p>
              </div>
            </div>
            
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <div>
                <strong>Suivi Symptômes</strong>
                <p>Suivez l'évolution de vos symptômes avec des graphiques</p>
              </div>
            </div>
            
            <div className="feature-item">
              <span className="feature-icon">⏰</span>
              <div>
                <strong>Rappels</strong>
                <p>Ne manquez plus vos prises de médicaments et rendez-vous</p>
              </div>
            </div>
          </div>

          <div className="important-note">
            <p>🔒 <strong>Vos données sont privées</strong></p>
            <p>Toutes vos informations sont stockées localement sur votre appareil. Aucune donnée n'est envoyée à des serveurs externes.</p>
          </div>

          <div className="getting-started">
            <p><strong>Commencez par :</strong></p>
            <ol>
              <li>Créer votre profil médical</li>
              <li>Ajouter vos contacts d'urgence</li>
              <li>Tester le mode urgence</li>
            </ol>
          </div>
        </div>
        
        <div className="modal-actions">
          <Link to="/profil" className="btn-primary" onClick={handleClose}>
            ✨ Créer mon profil
          </Link>
          <button className="btn-secondary" onClick={handleClose}>
            Plus tard
          </button>
        </div>

        <div className="modal-footer">
          <p className="disclaimer">
            ⚠️ Cette application ne remplace pas un avis médical professionnel
          </p>
        </div>
      </div>
    </div>
  );
}

export default WelcomeModal;
