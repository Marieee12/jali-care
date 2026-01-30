import { useState, useEffect } from 'react';
import { useMedical } from '../context/MedicalContext';
import { useNativeNotifications } from '../hooks/useNativeNotifications';
import { useNativeFeatures } from '../hooks/useNativeFeatures';
import LoadingSpinner from '../components/LoadingSpinner';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import './Reminders.css';

function Reminders() {
  const { reminders, addReminder, deleteReminder, markReminderComplete, isLoading } = useMedical();
  const { scheduleNotification, cancelNotification, isNative } = useNativeNotifications();
  const { triggerHaptic } = useNativeFeatures();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'medication',
    dateTime: '',
    repeat: 'none',
    notes: ''
  });

  if (isLoading) {
    return <LoadingSpinner message="Chargement des rappels..." />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Ajouter le rappel au contexte
    const newReminder = addReminder(formData);
    
    // Planifier la notification native si disponible
    if (isNative && newReminder) {
      const scheduled = await scheduleNotification({
        ...newReminder,
        date: formData.dateTime
      });
      
      if (scheduled) {
        console.log('✅ Notification native planifiée');
      }
    }
    
    // Feedback haptique
    triggerHaptic();
    
    setFormData({
      title: '',
      type: 'medication',
      dateTime: '',
      repeat: 'none',
      notes: ''
    });
    setShowForm(false);
  };

  const activeReminders = reminders.filter(r => !r.completed);
  const completedReminders = reminders.filter(r => r.completed);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'medication': return '';
      case 'appointment': return '';
      case 'test': return '🩺';
      default: return '';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'medication': return 'Médicament';
      case 'appointment': return 'Rendez-vous';
      case 'test': return 'Examen';
      default: return 'Autre';
    }
  };

  return (
    <div className="reminders">
      <h1>📅 Rappels médicaux</h1>
      
      {isNative && (
        <div className="native-indicator" style={{
          padding: '0.75rem',
          backgroundColor: '#dcfce7',
          border: '1px solid #86efac',
          borderRadius: '8px',
          marginBottom: '1rem',
          fontSize: '0.9rem',
          color: '#166534'
        }}>
          📱 Mode natif activé - Les notifications seront envoyées directement sur votre appareil
        </div>
      )}

      <button 
        className="btn-primary add-reminder-btn"
        onClick={() => {
          triggerHaptic();
          setShowForm(!showForm);
        }}
      >
        {showForm ? '✖ Annuler' : '➕ Ajouter un rappel'}
      </button>

      {showForm && (
        <form className="reminder-form" onSubmit={handleSubmit}>
          <h2>Nouveau rappel</h2>
          
          <div className="form-group">
            <label>Type de rappel *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              <option value="medication">Médicament</option>
              <option value="appointment">Rendez-vous médical</option>
              <option value="test">Examen / Analyse</option>
              <option value="other">Autre</option>
            </select>
          </div>

          <div className="form-group">
            <label>Titre *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Prendre fer, RDV cardiologue..."
              required
            />
          </div>

          <div className="form-group">
            <label>Date et heure *</label>
            <input
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Répétition</label>
            <select
              value={formData.repeat}
              onChange={(e) => setFormData({ ...formData, repeat: e.target.value })}
            >
              <option value="none">Aucune</option>
              <option value="daily">Quotidien</option>
              <option value="weekly">Hebdomadaire</option>
              <option value="monthly">Mensuel</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes (optionnel)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Dosage, instructions particulières..."
              rows="3"
            />
          </div>

          <button type="submit" className="btn-primary">
            Créer le rappel
          </button>
        </form>
      )}

      {/* Rappels actifs */}
      <div className="reminders-section">
        <h2>Rappels à venir ({activeReminders.length})</h2>
        {activeReminders.length === 0 ? (
          <p className="empty-state">Aucun rappel actif. Ajoutez vos rappels de traitement et rendez-vous.</p>
        ) : (
          <div className="reminder-list">
            {activeReminders
              .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime))
              .map((reminder) => (
                <div key={reminder.id} className="reminder-card active">
                  <div className="reminder-header">
                    <span className="reminder-type-icon">{getTypeIcon(reminder.type)}</span>
                    <div className="reminder-info">
                      <h3>{reminder.title}</h3>
                      <span className="reminder-type">{getTypeLabel(reminder.type)}</span>
                    </div>
                  </div>
                  <div className="reminder-datetime">
                    {format(new Date(reminder.dateTime), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                  </div>
                  {reminder.repeat !== 'none' && (
                    <div className="reminder-repeat">
                      Répétition: {reminder.repeat === 'daily' ? 'Quotidienne' : 
                                      reminder.repeat === 'weekly' ? 'Hebdomadaire' : 'Mensuelle'}
                    </div>
                  )}
                  {reminder.notes && (
                    <div className="reminder-notes">
                      {reminder.notes}
                    </div>
                  )}
                  <div className="reminder-actions">
                    <button
                      className="btn-complete"
                      onClick={async () => {
                        await triggerHaptic();
                        markReminderComplete(reminder.id);
                        if (isNative) {
                          await cancelNotification(reminder.id);
                        }
                      }}
                    >
                      ✓ Marquer comme fait
                    </button>
                    <button
                      className="btn-delete"
                      onClick={async () => {
                        await triggerHaptic();
                        if (isNative) {
                          await cancelNotification(reminder.id);
                        }
                        deleteReminder(reminder.id);
                      }}
                    >
                      🗑️ Supprimer
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Rappels complétés */}
      {completedReminders.length > 0 && (
        <div className="reminders-section">
          <h2>Rappels complétés ({completedReminders.length})</h2>
          <div className="reminder-list">
            {completedReminders
              .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
              .slice(0, 10)
              .map((reminder) => (
                <div key={reminder.id} className="reminder-card completed">
                  <div className="reminder-header">
                    <span className="reminder-type-icon">{getTypeIcon(reminder.type)}</span>
                    <div className="reminder-info">
                      <h3>{reminder.title}</h3>
                      <span className="reminder-type">{getTypeLabel(reminder.type)}</span>
                    </div>
                  </div>
                  <div className="reminder-datetime">
                    Complété le {format(new Date(reminder.completedAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                  </div>
                  <div className="reminder-actions">
                    <button
                      className="btn-delete"
                      onClick={() => deleteReminder(reminder.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reminders;
