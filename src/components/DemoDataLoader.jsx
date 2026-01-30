import { useState } from 'react';
import { loadSampleData, clearAllData } from '../utils/sampleData';
import './DemoDataLoader.css';

function DemoDataLoader() {
  const [showPanel, setShowPanel] = useState(false);

  const handleLoadData = () => {
    if (window.confirm('⚠️ Cela va remplacer toutes vos données actuelles par des données de démonstration. Continuer ?')) {
      loadSampleData();
      alert('✅ Données de démo chargées ! Rechargez la page pour voir les changements.');
      window.location.reload();
    }
  };

  const handleClearData = () => {
    if (window.confirm('⚠️ Êtes-vous sûr de vouloir effacer toutes les données ?')) {
      clearAllData();
      alert('🗑️ Données effacées ! Rechargez la page.');
      window.location.reload();
    }
  };

  return (
    <>
      <button 
        className="demo-toggle-btn" 
        onClick={() => setShowPanel(!showPanel)}
        title="Données de démonstration"
      >
        🎭
      </button>

      {showPanel && (
        <div className="demo-panel">
          <div className="demo-panel-header">
            <h3>🎭 Mode Démonstration</h3>
            <button onClick={() => setShowPanel(false)} className="demo-close-btn">✕</button>
          </div>
          
          <div className="demo-panel-content">
            <div className="demo-info">
              <p><strong>📋 Profil:</strong> Marie-Nissi Traoré</p>
              <p><strong>🩸 Maladie:</strong> Drépanocytose SS + Anémie</p>
              <p><strong>📞 Contacts:</strong> 3 contacts d'urgence</p>
              <p><strong>💊 Traitements:</strong> 4 médicaments</p>
            </div>

            <div className="demo-actions">
              <button onClick={handleLoadData} className="btn-load-demo">
                ⬇️ Charger les données de démo
              </button>
              <button onClick={handleClearData} className="btn-clear-demo">
                🗑️ Effacer toutes les données
              </button>
            </div>

            <div className="demo-credentials">
              <p><strong>Identifiants de test:</strong></p>
              <p>📧 Email: marie.traore@email.com</p>
              <p>🔑 Mot de passe: Demo123!</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DemoDataLoader;
