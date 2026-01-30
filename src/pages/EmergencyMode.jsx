import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useMedical } from '../context/MedicalContext';
import LoadingSpinner from '../components/LoadingSpinner';
import './EmergencyMode.css';

function EmergencyMode() {
  const { medicalProfile, getActiveDiseases, isLoading } = useMedical();
  const [showQR, setShowQR] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [sendingAlert, setSendingAlert] = useState(false);
  
  // Générer un ID unique pour le profil (en production, cela viendrait du backend)
  const profileId = localStorage.getItem('profileId') || (() => {
    const id = `profile-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('profileId', id);
    return id;
  })();
  
  // URL pour le QR code pointant vers la page publique
  const emergencyURL = `${window.location.origin}/urgence-public/${profileId}`;

  if (isLoading) {
    return <LoadingSpinner message="Chargement du mode urgence..." />;
  }
  
  const activeDiseases = getActiveDiseases();

  // Fonction pour alerter les proches
  const alertEmergencyContacts = () => {
    setSendingAlert(true);
    
    const contacts = medicalProfile.contactsUrgence || [];
    const activeDiseasesList = activeDiseases.join(', ');
    
    // Message d'urgence personnalisé
    const emergencyMessage = `ALERTE MÉDICALE - ${medicalProfile.prenom} ${medicalProfile.nom} a activé son bouton d'urgence. Conditions médicales: ${activeDiseasesList || 'Non spécifiées'}. Veuillez le/la contacter immédiatement.`;
    
    // Envoyer SMS via l'API SMS du téléphone
    if (contacts.length > 0) {
      // Pour iOS et Android - ouvre l'app SMS avec le message pré-rempli
      const phoneNumbers = contacts.map(c => c.telephone).filter(Boolean).join(',');
      const smsUrl = `sms:${phoneNumbers}${/iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(emergencyMessage)}`;
      
      window.location.href = smsUrl;
      
      // Également proposer d'appeler le premier contact
      setTimeout(() => {
        if (contacts[0]?.telephone) {
          const shouldCall = confirm(`Voulez-vous également appeler ${contacts[0].nom} (${contacts[0].relation}) ?`);
          if (shouldCall) {
            window.location.href = `tel:${contacts[0].telephone}`;
          }
        }
      }, 1000);
    }
    
    // Partage via Web Share API (si disponible)
    if (navigator.share) {
      navigator.share({
        title: 'ALERTE MÉDICALE',
        text: emergencyMessage,
      }).catch(err => console.log('Partage annulé'));
    }
    
    setTimeout(() => {
      setSendingAlert(false);
      setAlertSent(true);
    }, 1500);
  };

  return (
    <div className="emergency-mode">
      <div className="emergency-header">
        <div className="emergency-banner">
          <span className="emergency-icon-large"></span>
          <h1>MODE URGENCE</h1>
          <p>Informations médicales d'urgence</p>
        </div>
      </div>

      <div className="emergency-content">
        {/* Bouton d'alerte aux proches */}
        <div className="emergency-card priority-critical alert-card">
          <h2>Alerter mes proches</h2>
          <p className="alert-description">
            Envoyez immédiatement un message d'urgence à vos contacts avec vos informations médicales
          </p>
          <button 
            className={`btn-alert ${alertSent ? 'alert-sent' : ''}`}
            onClick={alertEmergencyContacts}
            disabled={sendingAlert || !medicalProfile.contactsUrgence?.length}
          >
            {sendingAlert ? (
              <>
                <span className="spinner"></span>
                Envoi en cours...
              </>
            ) : alertSent ? (
              <>
                Alerte envoyée
              </>
            ) : (
              <>
                ENVOYER L'ALERTE D'URGENCE
              </>
            )}
          </button>
          {!medicalProfile.contactsUrgence?.length && (
            <p className="alert-warning">Aucun contact d'urgence configuré. Ajoutez-en dans votre profil.</p>
          )}
          {alertSent && (
            <p className="alert-success">Vos contacts d'urgence ont été alertés avec vos informations médicales.</p>
          )}
        </div>
        {/* Informations essentielles */}
        <div className="emergency-card priority-high">
          <h2>Identité</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Nom complet:</label>
              <div className="info-value">{medicalProfile.prenom} {medicalProfile.nom}</div>
            </div>
            <div className="info-item">
              <label>Date de naissance:</label>
              <div className="info-value">{medicalProfile.dateNaissance || 'Non renseigné'}</div>
            </div>
          </div>
        </div>

        {/* Groupe sanguin */}
        <div className="emergency-card priority-high">
          <h2>Groupe sanguin</h2>
          <div className="blood-type-display">
            {medicalProfile.groupeSanguin || 'Non renseigné'}
          </div>
        </div>

        {/* Maladies actives */}
        {activeDiseases.length > 0 && (
          <div className="emergency-card priority-high">
            <h2>Conditions médicales</h2>
            <ul className="diseases-list">
              {activeDiseases.map((disease, index) => (
                <li key={index}>{disease}</li>
              ))}
            </ul>
            
            {/* Détails anémie */}
            {medicalProfile.anemie?.active && (
              <div className="disease-details">
                <h3>Anémie</h3>
                <p>Type: {medicalProfile.anemie.type}</p>
                <p>Taux d'hémoglobine: {medicalProfile.anemie.tauxHemoglobine}</p>
              </div>
            )}
            
            {/* Détails diabète */}
            {medicalProfile.diabete?.active && (
              <div className="disease-details">
                <h3>Diabète</h3>
                <p>Type: {medicalProfile.diabete.type}</p>
              </div>
            )}
            
            {/* Détails épilepsie */}
            {medicalProfile.epilepsie?.active && (
              <div className="disease-details">
                <h3>Épilepsie</h3>
                <p>Type: {medicalProfile.epilepsie.type}</p>
              </div>
            )}
          </div>
        )}

        {/* Traitement en cours */}
        {medicalProfile.traitementEnCours && medicalProfile.traitementEnCours.length > 0 && (
          <div className="emergency-card priority-medium">
            <h2>Traitement en cours</h2>
            <ul className="treatment-list">
              {medicalProfile.traitementEnCours.map((treatment, index) => (
                <li key={index}>{treatment}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Allergies */}
        {medicalProfile.allergies && medicalProfile.allergies.length > 0 && (
          <div className="emergency-card priority-critical">
            <h2>ALLERGIES</h2>
            <ul className="allergies-list">
              {medicalProfile.allergies.map((allergy, index) => (
                <li key={index}>{allergy}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Contacts d'urgence */}
        {medicalProfile.contactsUrgence && medicalProfile.contactsUrgence.length > 0 && (
          <div className="emergency-card priority-high">
            <h2>Contacts d'urgence</h2>
            {medicalProfile.contactsUrgence.map((contact, index) => (
              contact.nom && (
                <div key={index} className="contact-item">
                  <div className="contact-name">{contact.nom} ({contact.relation})</div>
                  <a href={`tel:${contact.telephone}`} className="contact-phone">
                    {contact.telephone}
                  </a>
                </div>
              )
            ))}
          </div>
        )}

        {/* Médecin traitant */}
        {medicalProfile.medecinTraitant?.nom && (
          <div className="emergency-card priority-medium">
            <h2>Médecin traitant</h2>
            <div className="contact-item">
              <div className="contact-name">{medicalProfile.medecinTraitant.nom}</div>
              <a href={`tel:${medicalProfile.medecinTraitant.telephone}`} className="contact-phone">
                {medicalProfile.medecinTraitant.telephone}
              </a>
              <p className="contact-address">{medicalProfile.medecinTraitant.adresse}</p>
            </div>
          </div>
        )}

        {/* QR Code */}
        <div className="emergency-card qr-card">
          <h2>QR Code d'urgence</h2>
          <p>À scanner par les urgences pour accès rapide</p>
          <button 
            className="btn-primary"
            onClick={() => setShowQR(!showQR)}
          >
            {showQR ? 'Masquer le QR Code' : 'Afficher le QR Code'}
          </button>
          
          {showQR && (
            <div className="qr-code-container">
              <QRCodeSVG 
                value={emergencyURL}
                size={200}
                level="H"
                includeMargin={true}
              />
              <p className="qr-url">{emergencyURL}</p>
            </div>
          )}
        </div>

        {/* Note importante */}
        <div className="emergency-note">
          <p>Ces informations sont essentielles pour les secours. Assurez-vous qu'elles sont à jour.</p>
        </div>
      </div>
    </div>
  );
}

export default EmergencyMode;
