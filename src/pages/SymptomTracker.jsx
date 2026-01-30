import { useState } from 'react';
import { useMedical } from '../context/MedicalContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import './SymptomTracker.css';

function SymptomTracker() {
  const { symptoms, addSymptom, deleteSymptom, isLoading } = useMedical();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fatigue: 0,
    etourdissements: 0,
    essoufflement: 0,
    palpitations: 0,
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addSymptom(formData);
    setFormData({
      fatigue: 0,
      etourdissements: 0,
      essoufflement: 0,
      palpitations: 0,
      notes: ''
    });
    setShowForm(false);
  };

  if (isLoading) {
    return <LoadingSpinner message="Chargement des symptômes..." />;
  }

  // Préparer les données pour le graphique
  const chartData = symptoms.slice(-30).map(symptom => ({
    date: format(new Date(symptom.date), 'dd/MM', { locale: fr }),
    fatigue: symptom.fatigue,
    etourdissements: symptom.etourdissements,
    essoufflement: symptom.essoufflement,
    palpitations: symptom.palpitations
  }));

  const getIntensityLabel = (value) => {
    if (value === 0) return 'Aucun';
    if (value <= 3) return 'Léger';
    if (value <= 6) return 'Modéré';
    return 'Sévère';
  };

  const getIntensityClass = (value) => {
    if (value === 0) return 'none';
    if (value <= 3) return 'mild';
    if (value <= 6) return 'moderate';
    return 'severe';
  };

  return (
    <div className="symptom-tracker">
      <h1>Suivi des symptômes</h1>

      <button 
        className="btn-primary add-symptom-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Annuler' : 'Ajouter des symptômes'}
      </button>

      {showForm && (
        <form className="symptom-form" onSubmit={handleSubmit}>
          <h2>Enregistrer vos symptômes</h2>
          
          <div className="symptom-input-group">
            <label>
              Fatigue
              <span className={`intensity-label ${getIntensityClass(formData.fatigue)}`}>
                {getIntensityLabel(formData.fatigue)} ({formData.fatigue}/10)
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={formData.fatigue}
              onChange={(e) => setFormData({ ...formData, fatigue: parseInt(e.target.value) })}
              className="symptom-slider"
            />
          </div>

          <div className="symptom-input-group">
            <label>
              Étourdissements
              <span className={`intensity-label ${getIntensityClass(formData.etourdissements)}`}>
                {getIntensityLabel(formData.etourdissements)} ({formData.etourdissements}/10)
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={formData.etourdissements}
              onChange={(e) => setFormData({ ...formData, etourdissements: parseInt(e.target.value) })}
              className="symptom-slider"
            />
          </div>

          <div className="symptom-input-group">
            <label>
              Essoufflement
              <span className={`intensity-label ${getIntensityClass(formData.essoufflement)}`}>
                {getIntensityLabel(formData.essoufflement)} ({formData.essoufflement}/10)
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={formData.essoufflement}
              onChange={(e) => setFormData({ ...formData, essoufflement: parseInt(e.target.value) })}
              className="symptom-slider"
            />
          </div>

          <div className="symptom-input-group">
            <label>
              Palpitations
              <span className={`intensity-label ${getIntensityClass(formData.palpitations)}`}>
                {getIntensityLabel(formData.palpitations)} ({formData.palpitations}/10)
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={formData.palpitations}
              onChange={(e) => setFormData({ ...formData, palpitations: parseInt(e.target.value) })}
              className="symptom-slider"
            />
          </div>

          <div className="form-group">
            <label>Notes (optionnel)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Contexte, activités, repas, etc."
              rows="3"
            />
          </div>

          <button type="submit" className="btn-primary">
            Enregistrer
          </button>
        </form>
      )}

      {/* Graphique */}
      {chartData.length > 0 && (
        <div className="chart-container">
          <h2>Évolution des symptômes (30 derniers jours)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="fatigue" stroke="#8884d8" name="Fatigue" />
              <Line type="monotone" dataKey="etourdissements" stroke="#82ca9d" name="Étourdissements" />
              <Line type="monotone" dataKey="essoufflement" stroke="#ffc658" name="Essoufflement" />
              <Line type="monotone" dataKey="palpitations" stroke="#ff7c7c" name="Palpitations" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Historique */}
      <div className="symptom-history">
        <h2>📋 Historique</h2>
        {symptoms.length === 0 ? (
          <p className="empty-state">Aucun symptôme enregistré. Commencez à suivre vos symptômes pour voir votre évolution.</p>
        ) : (
          <div className="symptom-list">
            {symptoms.slice().reverse().map((symptom) => (
              <div key={symptom.id} className="symptom-card">
                <div className="symptom-header">
                  <span className="symptom-date">
                    {format(new Date(symptom.date), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                  </span>
                  <button
                    className="btn-delete"
                    onClick={() => deleteSymptom(symptom.id)}
                  >
                    
                  </button>
                </div>
                <div className="symptom-details">
                  <div className="symptom-item">
                    <span>Fatigue:</span>
                    <span className={getIntensityClass(symptom.fatigue)}>
                      {getIntensityLabel(symptom.fatigue)} ({symptom.fatigue}/10)
                    </span>
                  </div>
                  <div className="symptom-item">
                    <span>Étourdissements:</span>
                    <span className={getIntensityClass(symptom.etourdissements)}>
                      {getIntensityLabel(symptom.etourdissements)} ({symptom.etourdissements}/10)
                    </span>
                  </div>
                  <div className="symptom-item">
                    <span>Essoufflement:</span>
                    <span className={getIntensityClass(symptom.essoufflement)}>
                      {getIntensityLabel(symptom.essoufflement)} ({symptom.essoufflement}/10)
                    </span>
                  </div>
                  <div className="symptom-item">
                    <span>Palpitations:</span>
                    <span className={getIntensityClass(symptom.palpitations)}>
                      {getIntensityLabel(symptom.palpitations)} ({symptom.palpitations}/10)
                    </span>
                  </div>
                  {symptom.notes && (
                    <div className="symptom-notes">
                      <strong>Notes:</strong> {symptom.notes}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SymptomTracker;
