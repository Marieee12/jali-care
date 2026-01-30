import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './EmergencyPublic.css';

/**
 * Page publique d'urgence - accessible via QR code
 * Mode lecture seule pour les professionnels de santé
 */
function EmergencyPublic() {
  const { profileId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessGranted, setAccessGranted] = useState(false);

  useEffect(() => {
    // Simuler le chargement du profil depuis le localStorage
    // En production, cela viendrait d'une API sécurisée
    const loadProfile = () => {
      try {
        const savedProfile = localStorage.getItem('medicalProfile');
        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
          setAccessGranted(true);
        }
      } catch (error) {
        console.error('Erreur de chargement du profil', error);
      } finally {
        setLoading(false);
      }
    };

    setTimeout(loadProfile, 500); // Simule un délai réseau
  }, [profileId]);

  const getActiveDiseases = () => {
    if (!profile) return [];
    const diseases = [];
    
    if (profile.anemie?.active) diseases.push(`Anémie (${profile.anemie.type || 'non spécifié'})`);
    if (profile.diabete?.active) diseases.push(`Diabète (${profile.diabete.type || 'non spécifié'})`);
    if (profile.epilepsie?.active) diseases.push(`Épilepsie (${profile.epilepsie.type || 'non spécifié'})`);
    if (profile.asthme?.active) diseases.push(`Asthme (${profile.asthme.severite || 'non spécifié'})`);
    if (profile.maladieCardiaque?.active) diseases.push(`Maladie cardiaque (${profile.maladieCardiaque.type || 'non spécifié'})`);
    
    return diseases;
  };

  if (loading) {
    return (
      <div className="emergency-public loading">
        <div className="spinner-large"></div>
        <p>Chargement des informations médicales...</p>
      </div>
    );
  }

  if (!accessGranted || !profile) {
    return (
      <div className="emergency-public error">
        <div className="error-icon">⚠️</div>
        <h1>Accès refusé</h1>
        <p>Ce profil médical n'est pas accessible ou n'existe pas.</p>
      </div>
    );
  }

  const activeDiseases = getActiveDiseases();

  return (
    <div className="emergency-public">
      {/* Header professionnel */}
      <header className="emergency-public-header">
        <div className="header-badge">
          <span className="medical-icon">🏥</span>
          <div>
            <h1>PROFIL MÉDICAL D'URGENCE</h1>
            <p className="access-mode">Mode lecture seule - Professionnel de santé</p>
          </div>
        </div>
        <div className="timestamp">
          Consulté le {new Date().toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </header>

      <div className="emergency-public-content">
        {/* Identité */}
        <section className="info-section critical">
          <h2>👤 Identité du patient</h2>
          <div className="info-grid">
            <div className="info-box">
              <label>Nom complet</label>
              <div className="value large">{profile.prenom} {profile.nom}</div>
            </div>
            <div className="info-box">
              <label>Date de naissance</label>
              <div className="value">{profile.dateNaissance || 'Non renseigné'}</div>
            </div>
          </div>
        </section>

        {/* Groupe sanguin */}
        <section className="info-section critical">
          <h2>🩸 Groupe sanguin</h2>
          <div className="blood-type-large">
            {profile.groupeSanguin || 'NON RENSEIGNÉ'}
          </div>
        </section>

        {/* Conditions médicales */}
        {activeDiseases.length > 0 && (
          <section className="info-section high">
            <h2>⚕️ Conditions médicales actives</h2>
            <ul className="medical-list">
              {activeDiseases.map((disease, index) => (
                <li key={index} className="medical-item">
                  <span className="bullet">•</span>
                  {disease}
                </li>
              ))}
            </ul>

            {/* Détails spécifiques */}
            {profile.anemie?.active && (
              <div className="detail-box">
                <h3>Détails - Anémie</h3>
                <p><strong>Type:</strong> {profile.anemie.type || 'Non spécifié'}</p>
                <p><strong>Hémoglobine:</strong> {profile.anemie.tauxHemoglobine || 'Non renseigné'}</p>
                <p><strong>Dépistage:</strong> {profile.anemie.dateDepistage || 'Non renseigné'}</p>
              </div>
            )}
          </section>
        )}

        {/* Allergies - CRITIQUE */}
        {profile.allergies && profile.allergies.length > 0 && profile.allergies[0] !== '' && (
          <section className="info-section critical allergies">
            <h2>⚠️ ALLERGIES - ATTENTION</h2>
            <ul className="allergy-list">
              {profile.allergies.map((allergy, index) => (
                allergy && <li key={index} className="allergy-item">{allergy}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Traitement en cours */}
        {profile.traitementEnCours && profile.traitementEnCours.length > 0 && profile.traitementEnCours[0] !== '' && (
          <section className="info-section medium">
            <h2>💊 Traitement en cours</h2>
            <ul className="treatment-list">
              {profile.traitementEnCours.map((treatment, index) => (
                treatment && <li key={index} className="treatment-item">{treatment}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Contacts d'urgence */}
        {profile.contactsUrgence && profile.contactsUrgence.length > 0 && (
          <section className="info-section high">
            <h2>📞 Contacts d'urgence</h2>
            <div className="contacts-grid">
              {profile.contactsUrgence.map((contact, index) => (
                contact.nom && (
                  <div key={index} className="contact-card">
                    <div className="contact-name">{contact.nom}</div>
                    <div className="contact-relation">{contact.relation}</div>
                    <a href={`tel:${contact.telephone}`} className="contact-phone-link">
                      📞 {contact.telephone}
                    </a>
                  </div>
                )
              ))}
            </div>
          </section>
        )}

        {/* Médecin traitant */}
        {profile.medecinTraitant?.nom && (
          <section className="info-section medium">
            <h2>👨‍⚕️ Médecin traitant</h2>
            <div className="doctor-card">
              <div className="doctor-name">{profile.medecinTraitant.nom}</div>
              <a href={`tel:${profile.medecinTraitant.telephone}`} className="doctor-phone">
                📞 {profile.medecinTraitant.telephone}
              </a>
              <p className="doctor-address">{profile.medecinTraitant.adresse}</p>
            </div>
          </section>
        )}

        {/* Note de confidentialité */}
        <section className="confidentiality-notice">
          <p>
            ⚖️ <strong>Confidentialité médicale</strong> - Ces informations sont strictement confidentielles 
            et ne doivent être utilisées que dans le cadre d'une urgence médicale. 
            Toute utilisation abusive est passible de sanctions légales.
          </p>
        </section>
      </div>
    </div>
  );
}

export default EmergencyPublic;
