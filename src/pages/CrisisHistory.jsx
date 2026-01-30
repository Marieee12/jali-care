import { useState } from 'react';
import { useMedical } from '../context/MedicalContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import './CrisisHistory.css';

function CrisisHistory() {
  const { crisisHistory, addCrisis, deleteCrisis, isLoading } = useMedical();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'malaise',
    severity: 'modere',
    duration: '',
    context: '',
    symptoms: '',
    intervention: ''
  });

  if (isLoading) {
    return <LoadingSpinner message="Chargement de l'historique..." />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    addCrisis(formData);
    setFormData({
      type: 'malaise',
      severity: 'modere',
      duration: '',
      context: '',
      symptoms: '',
      intervention: ''
    });
    setShowForm(false);
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case 'leger': return 'Léger';
      case 'modere': return 'Modéré';
      case 'severe': return 'Sévère';
      default: return severity;
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'leger': return 'mild';
      case 'modere': return 'moderate';
      case 'severe': return 'severe';
      default: return '';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'malaise': return 'Malaise';
      case 'crise': return 'Crise';
      case 'chute': return 'Chute';
      case 'urgence': return 'Urgence';
      default: return type;
    }
  };

  return (
    <div className="crisis-history">
      <h1>Historique des crises et malaises</h1>

      <button 
        className="btn-primary add-crisis-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Annuler' : 'Enregistrer un incident'}
      </button>

      {showForm && (
        <form className="crisis-form" onSubmit={handleSubmit}>
          <h2>Nouvel incident médical</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Type d'incident *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option value="malaise">Malaise</option>
                <option value="crise">Crise</option>
                <option value="chute">Chute</option>
                <option value="urgence">Urgence</option>
              </select>
            </div>

            <div className="form-group">
              <label>Sévérité *</label>
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                required
              >
                <option value="leger">Léger</option>
                <option value="modere">Modéré</option>
                <option value="severe">Sévère</option>
              </select>
            </div>

            <div className="form-group">
              <label>Durée</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="Ex: 5 minutes, 1 heure..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>Contexte / Circonstances</label>
            <textarea
              value={formData.context}
              onChange={(e) => setFormData({ ...formData, context: e.target.value })}
              placeholder="Que faisiez-vous ? Où étiez-vous ? Heure de la journée..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Symptômes ressentis</label>
            <textarea
              value={formData.symptoms}
              onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
              placeholder="Vertiges, nausées, douleurs, perte de conscience..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Intervention / Traitement</label>
            <textarea
              value={formData.intervention}
              onChange={(e) => setFormData({ ...formData, intervention: e.target.value })}
              placeholder="Repos, médicament, appel urgences, hospitalisation..."
              rows="3"
            />
          </div>

          <button type="submit" className="btn-primary">
            Enregistrer
          </button>
        </form>
      )}

      {/* Liste des incidents */}
      <div className="crisis-list-container">
        <h2>Historique ({crisisHistory.length} incident{crisisHistory.length > 1 ? 's' : ''})</h2>
        {crisisHistory.length === 0 ? (
          <p className="empty-state">Aucun incident enregistré. Documentez vos crises et malaises pour un meilleur suivi médical.</p>
        ) : (
          <div className="crisis-list">
            {crisisHistory.slice().reverse().map((crisis) => (
              <div key={crisis.id} className={`crisis-card ${getSeverityClass(crisis.severity)}`}>
                <div className="crisis-header">
                  <div className="crisis-type-severity">
                    <span className="crisis-type">{getTypeLabel(crisis.type)}</span>
                    <span className={`crisis-severity ${getSeverityClass(crisis.severity)}`}>
                      {getSeverityLabel(crisis.severity)}
                    </span>
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => deleteCrisis(crisis.id)}
                  >
                  </button>
                </div>
                
                <div className="crisis-date">
                  {format(new Date(crisis.date), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                </div>

                {crisis.duration && (
                  <div className="crisis-detail">
                    <strong>Durée:</strong> {crisis.duration}
                  </div>
                )}

                {crisis.context && (
                  <div className="crisis-detail">
                    <strong>Contexte:</strong> {crisis.context}
                  </div>
                )}

                {crisis.symptoms && (
                  <div className="crisis-detail">
                    <strong>Symptômes:</strong> {crisis.symptoms}
                  </div>
                )}

                {crisis.intervention && (
                  <div className="crisis-detail">
                    <strong>Intervention:</strong> {crisis.intervention}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Statistiques */}
      {crisisHistory.length > 0 && (
        <div className="crisis-stats">
          <h2>Statistiques</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{crisisHistory.length}</div>
              <div className="stat-label">Total incidents</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {crisisHistory.filter(c => c.severity === 'severe').length}
              </div>
              <div className="stat-label">Incidents sévères</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {crisisHistory.filter(c => {
                  const date = new Date(c.date);
                  const now = new Date();
                  const diffTime = Math.abs(now - date);
                  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                  return diffDays <= 30;
                }).length}
              </div>
              <div className="stat-label">Ce mois-ci</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CrisisHistory;
