import { useState, useEffect } from 'react';
import { useMedical } from '../context/MedicalContext';
import LoadingSpinner from '../components/LoadingSpinner';
import './MedicalProfile.css';

function MedicalProfile() {
  const { medicalProfile, updateMedicalProfile, isLoading } = useMedical();
  const [formData, setFormData] = useState(medicalProfile);
  const [isEditing, setIsEditing] = useState(false);

  // Synchroniser formData avec medicalProfile quand il change
  useEffect(() => {
    setFormData(medicalProfile);
  }, [medicalProfile]);

  // Vérifier si le profil est rempli (au moins nom, prénom, et groupe sanguin)
  const isProfileComplete = medicalProfile?.prenom && medicalProfile?.nom && medicalProfile?.groupeSanguin;

  if (isLoading) {
    return <LoadingSpinner message="Chargement du profil médical..." />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDiseaseChange = (disease, field, value) => {
    setFormData({
      ...formData,
      [disease]: {
        ...formData[disease],
        [field]: value
      }
    });
  };

  const handleArrayChange = (arrayName, index, value) => {
    const newArray = [...formData[arrayName]];
    newArray[index] = value;
    setFormData({ ...formData, [arrayName]: newArray });
  };

  const handleContactChange = (index, field, value) => {
    const newContacts = [...formData.contactsUrgence];
    newContacts[index] = { ...newContacts[index], [field]: value };
    setFormData({ ...formData, contactsUrgence: newContacts });
  };

  const addContact = () => {
    setFormData({
      ...formData,
      contactsUrgence: [...formData.contactsUrgence, { nom: '', telephone: '', relation: '' }]
    });
  };

  const removeContact = (index) => {
    const newContacts = formData.contactsUrgence.filter((_, i) => i !== index);
    setFormData({ ...formData, contactsUrgence: newContacts });
  };

  const addTreatment = () => {
    setFormData({
      ...formData,
      traitementEnCours: [...(formData.traitementEnCours || []), '']
    });
  };

  const removeTreatment = (index) => {
    const newTreatments = formData.traitementEnCours.filter((_, i) => i !== index);
    setFormData({ ...formData, traitementEnCours: newTreatments });
  };

  const addAllergy = () => {
    setFormData({
      ...formData,
      allergies: [...(formData.allergies || []), '']
    });
  };

  const removeAllergy = (index) => {
    const newAllergies = formData.allergies.filter((_, i) => i !== index);
    setFormData({ ...formData, allergies: newAllergies });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMedicalProfile(formData);
    setIsEditing(false);
    alert('Profil médical mis à jour avec succès !');
  };

  const handleEdit = () => {
    setFormData(medicalProfile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(medicalProfile);
    setIsEditing(false);
  };

  return (
    <div className="medical-profile">
      {/* Mode Affichage - Profil complété */}
      {isProfileComplete && !isEditing ? (
        <>
          <div className="profile-header">
            <div className="profile-header-content">
              <div className="profile-avatar">
                {medicalProfile.prenom?.[0]}{medicalProfile.nom?.[0]}
              </div>
              <div className="profile-info">
                <h1>{medicalProfile.prenom} {medicalProfile.nom}</h1>
                <p className="profile-subtitle">
                  {medicalProfile.age ? `${medicalProfile.age} ans` : ''} 
                  {medicalProfile.age && medicalProfile.groupeSanguin ? ' • ' : ''}
                  {medicalProfile.groupeSanguin ? `Groupe ${medicalProfile.groupeSanguin}` : ''}
                </p>
              </div>
            </div>
            <button onClick={handleEdit} className="btn-edit-profile">
              ✏️ Modifier le profil
            </button>
          </div>

          {/* Informations personnelles */}
          <section className="profile-view-section">
            <h2>👤 Informations personnelles</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Prénom</label>
                <p>{medicalProfile.prenom || '-'}</p>
              </div>
              <div className="info-item">
                <label>Nom</label>
                <p>{medicalProfile.nom || '-'}</p>
              </div>
              <div className="info-item">
                <label>Date de naissance</label>
                <p>{medicalProfile.dateNaissance || '-'}</p>
              </div>
              <div className="info-item">
                <label>Âge</label>
                <p>{medicalProfile.age ? `${medicalProfile.age} ans` : '-'}</p>
              </div>
              <div className="info-item">
                <label>Sexe</label>
                <p>{medicalProfile.sexe || '-'}</p>
              </div>
              <div className="info-item">
                <label>Téléphone</label>
                <p>{medicalProfile.telephone || '-'}</p>
              </div>
              <div className="info-item">
                <label>Email</label>
                <p>{medicalProfile.email || '-'}</p>
              </div>
              <div className="info-item">
                <label>Adresse</label>
                <p>{medicalProfile.adresse || '-'}</p>
              </div>
            </div>
          </section>

          {/* Informations médicales */}
          <section className="profile-view-section">
            <h2>🩺 Informations médicales</h2>
            <div className="info-grid">
              <div className="info-item highlight-blood">
                <label>Groupe sanguin</label>
                <p className="blood-type-large">{medicalProfile.groupeSanguin || '-'}</p>
              </div>
              <div className="info-item">
                <label>Poids</label>
                <p>{medicalProfile.poids ? `${medicalProfile.poids} kg` : '-'}</p>
              </div>
              <div className="info-item">
                <label>Taille</label>
                <p>{medicalProfile.taille ? `${medicalProfile.taille} cm` : '-'}</p>
              </div>
            </div>
          </section>

          {/* Maladies chroniques */}
          {(medicalProfile.drepanocytose?.active || medicalProfile.diabete?.active || medicalProfile.epilepsie?.active) && (
            <section className="profile-view-section">
              <h2>🏥 Maladies chroniques</h2>
              <div className="diseases-list">
                {medicalProfile.drepanocytose?.active && (
                  <div className="disease-card">
                    <h3>🩸 Drépanocytose</h3>
                    <div className="disease-details">
                      <p><strong>Type:</strong> {medicalProfile.drepanocytose.type || 'Non spécifié'}</p>
                      <p><strong>Diagnostic:</strong> {medicalProfile.drepanocytose.dateDebut || '-'}</p>
                      {medicalProfile.drepanocytose.notes && (
                        <p><strong>Notes:</strong> {medicalProfile.drepanocytose.notes}</p>
                      )}
                    </div>
                  </div>
                )}
                {medicalProfile.diabete?.active && (
                  <div className="disease-card">
                    <h3>🍬 Diabète</h3>
                    <div className="disease-details">
                      <p><strong>Type:</strong> {medicalProfile.diabete.type || 'Non spécifié'}</p>
                      <p><strong>Diagnostic:</strong> {medicalProfile.diabete.dateDebut || '-'}</p>
                      {medicalProfile.diabete.notes && (
                        <p><strong>Notes:</strong> {medicalProfile.diabete.notes}</p>
                      )}
                    </div>
                  </div>
                )}
                {medicalProfile.epilepsie?.active && (
                  <div className="disease-card">
                    <h3>⚡ Épilepsie</h3>
                    <div className="disease-details">
                      <p><strong>Type:</strong> {medicalProfile.epilepsie.type || 'Non spécifié'}</p>
                      <p><strong>Diagnostic:</strong> {medicalProfile.epilepsie.dateDebut || '-'}</p>
                      {medicalProfile.epilepsie.notes && (
                        <p><strong>Notes:</strong> {medicalProfile.epilepsie.notes}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Allergies */}
          {medicalProfile.allergies?.length > 0 && medicalProfile.allergies[0] !== '' && (
            <section className="profile-view-section">
              <h2>⚠️ Allergies</h2>
              <div className="tags-list">
                {medicalProfile.allergies.map((allergy, index) => (
                  allergy && <span key={index} className="tag tag-danger">{allergy}</span>
                ))}
              </div>
            </section>
          )}

          {/* Traitements en cours */}
          {medicalProfile.traitementEnCours?.length > 0 && medicalProfile.traitementEnCours[0] !== '' && (
            <section className="profile-view-section">
              <h2>💊 Traitements en cours</h2>
              <div className="tags-list">
                {medicalProfile.traitementEnCours.map((treatment, index) => (
                  treatment && <span key={index} className="tag tag-primary">{treatment}</span>
                ))}
              </div>
            </section>
          )}

          {/* Contacts d'urgence */}
          {medicalProfile.contactsUrgence?.length > 0 && (
            <section className="profile-view-section">
              <h2>📞 Contacts d'urgence</h2>
              <div className="contacts-grid">
                {medicalProfile.contactsUrgence.map((contact, index) => (
                  contact.nom && (
                    <div key={index} className="contact-card-view">
                      <div className="contact-avatar">{contact.nom?.[0]}</div>
                      <div className="contact-details">
                        <h3>{contact.nom}</h3>
                        <p className="contact-relation">{contact.relation}</p>
                        <p className="contact-phone">{contact.telephone}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </section>
          )}

          {/* Médecin traitant */}
          {medicalProfile.medecinTraitant?.nom && (
            <section className="profile-view-section">
              <h2>👨‍⚕️ Médecin traitant</h2>
              <div className="doctor-card-view">
                <div className="doctor-info">
                  <h3>{medicalProfile.medecinTraitant.nom}</h3>
                  {medicalProfile.medecinTraitant.specialite && (
                    <p className="doctor-specialty">{medicalProfile.medecinTraitant.specialite}</p>
                  )}
                  {medicalProfile.medecinTraitant.telephone && (
                    <p className="doctor-contact">📞 {medicalProfile.medecinTraitant.telephone}</p>
                  )}
                  {medicalProfile.medecinTraitant.adresse && (
                    <p className="doctor-address">📍 {medicalProfile.medecinTraitant.adresse}</p>
                  )}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        /* Mode Édition - Formulaire */
        <>
          <div className="edit-header">
            <h1>{isProfileComplete ? 'Modifier le profil médical' : 'Créer mon profil médical'}</h1>
            {isEditing && (
              <button onClick={handleCancel} className="btn-cancel-edit">
                ✕ Annuler
              </button>
            )}
          </div>
      
          <form onSubmit={handleSubmit}>
            {/* Informations personnelles */}
            <section className="form-section">
              <h2>👤 Informations personnelles</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Marie"
                  />
                </div>
                <div className="form-group">
                  <label>Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Dupont"
                  />
                </div>
                <div className="form-group">
                  <label>Date de naissance *</label>
                  <input
                    type="date"
                    name="dateNaissance"
                    value={formData.dateNaissance}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Âge</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Ex: 25"
                    min="0"
                    max="150"
                  />
                </div>
                <div className="form-group">
                  <label>Sexe</label>
                  <select
                    name="sexe"
                    value={formData.sexe}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner</option>
                    <option value="Homme">Homme</option>
                    <option value="Femme">Femme</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                  />
                </div>
                <div className="form-group">
                  <label>Adresse</label>
                  <input
                    type="text"
                    name="adresse"
                    value={formData.adresse}
                    onChange={handleChange}
                    placeholder="123 Rue de la Paix, 75001 Paris"
                  />
                </div>
              </div>
            </section>

            {/* Informations médicales */}
            <section className="form-section">
              <h2>🩺 Informations médicales</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Groupe sanguin *</label>
                  <select
                    name="groupeSanguin"
                    value={formData.groupeSanguin}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Poids (kg)</label>
                  <input
                    type="number"
                    name="poids"
                    value={formData.poids}
                    onChange={handleChange}
                    placeholder="Ex: 70"
                    min="0"
                    step="0.1"
                  />
                </div>
                <div className="form-group">
                  <label>Taille (cm)</label>
                  <input
                    type="number"
                    name="taille"
                    value={formData.taille}
                    onChange={handleChange}
                    placeholder="Ex: 175"
                    min="0"
                    step="1"
                  />
                </div>
              </div>
            </section>

        {/* Anémie */}
        <section className="form-section">
          <h2>🩸 Anémie</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.anemie?.active || false}
                onChange={(e) => handleDiseaseChange('anemie', 'active', e.target.checked)}
              />
              Je souffre d'anémie
            </label>
          </div>
          
          {formData.anemie?.active && (
            <div className="form-grid">
              <div className="form-group">
                <label>Type d'anémie</label>
                <input
                  type="text"
                  value={formData.anemie.type || ''}
                  onChange={(e) => handleDiseaseChange('anemie', 'type', e.target.value)}
                  placeholder="Ex: Ferriprive, hémolytique..."
                />
              </div>
              <div className="form-group">
                <label>Taux d'hémoglobine récent</label>
                <input
                  type="text"
                  value={formData.anemie.tauxHemoglobine || ''}
                  onChange={(e) => handleDiseaseChange('anemie', 'tauxHemoglobine', e.target.value)}
                  placeholder="Ex: 10 g/dL"
                />
              </div>
              <div className="form-group">
                <label>Date du dépistage</label>
                <input
                  type="date"
                  value={formData.anemie.dateDepistage || ''}
                  onChange={(e) => handleDiseaseChange('anemie', 'dateDepistage', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Diabète */}
        <section className="form-section">
          <h2>🍬 Diabète</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.diabete?.active || false}
                onChange={(e) => handleDiseaseChange('diabete', 'active', e.target.checked)}
              />
              Je souffre de diabète
            </label>
          </div>
          
          {formData.diabete?.active && (
            <div className="form-grid">
              <div className="form-group">
                <label>Type de diabète</label>
                <select
                  value={formData.diabete.type || ''}
                  onChange={(e) => handleDiseaseChange('diabete', 'type', e.target.value)}
                >
                  <option value="">Sélectionner</option>
                  <option value="Type 1">Type 1</option>
                  <option value="Type 2">Type 2</option>
                  <option value="Gestationnel">Gestationnel</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date du dépistage</label>
                <input
                  type="date"
                  value={formData.diabete.dateDepistage || ''}
                  onChange={(e) => handleDiseaseChange('diabete', 'dateDepistage', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Épilepsie */}
        <section className="form-section">
          <h2>⚡ Épilepsie</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.epilepsie?.active || false}
                onChange={(e) => handleDiseaseChange('epilepsie', 'active', e.target.checked)}
              />
              Je souffre d'épilepsie
            </label>
          </div>
          
          {formData.epilepsie?.active && (
            <div className="form-grid">
              <div className="form-group">
                <label>Type d'épilepsie</label>
                <input
                  type="text"
                  value={formData.epilepsie.type || ''}
                  onChange={(e) => handleDiseaseChange('epilepsie', 'type', e.target.value)}
                  placeholder="Ex: Généralisée, focale..."
                />
              </div>
              <div className="form-group">
                <label>Date du dépistage</label>
                <input
                  type="date"
                  value={formData.epilepsie.dateDepistage || ''}
                  onChange={(e) => handleDiseaseChange('epilepsie', 'dateDepistage', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Asthme */}
        <section className="form-section">
          <h2>Asthme</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.asthme?.active || false}
                onChange={(e) => handleDiseaseChange('asthme', 'active', e.target.checked)}
              />
              Je souffre d'asthme
            </label>
          </div>
          
          {formData.asthme?.active && (
            <div className="form-grid">
              <div className="form-group">
                <label>Sévérité</label>
                <select
                  value={formData.asthme.severite || ''}
                  onChange={(e) => handleDiseaseChange('asthme', 'severite', e.target.value)}
                >
                  <option value="">Sélectionner</option>
                  <option value="Léger">Léger</option>
                  <option value="Modéré">Modéré</option>
                  <option value="Sévère">Sévère</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date du dépistage</label>
                <input
                  type="date"
                  value={formData.asthme.dateDepistage || ''}
                  onChange={(e) => handleDiseaseChange('asthme', 'dateDepistage', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Maladie cardiaque */}
        <section className="form-section">
          <h2>❤️ Maladie cardiaque</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.maladieCardiaque?.active || false}
                onChange={(e) => handleDiseaseChange('maladieCardiaque', 'active', e.target.checked)}
              />
              Je souffre d'une maladie cardiaque
            </label>
          </div>
          
          {formData.maladieCardiaque?.active && (
            <div className="form-grid">
              <div className="form-group">
                <label>Type de maladie</label>
                <input
                  type="text"
                  value={formData.maladieCardiaque.type || ''}
                  onChange={(e) => handleDiseaseChange('maladieCardiaque', 'type', e.target.value)}
                  placeholder="Ex: Insuffisance cardiaque, arythmie..."
                />
              </div>
              <div className="form-group">
                <label>Date du dépistage</label>
                <input
                  type="date"
                  value={formData.maladieCardiaque.dateDepistage || ''}
                  onChange={(e) => handleDiseaseChange('maladieCardiaque', 'dateDepistage', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

        {/* Traitement en cours */}
        <section className="form-section">
          <h2>💊 Traitement en cours</h2>
          {formData.traitementEnCours && formData.traitementEnCours.map((treatment, index) => (
            <div key={index} className="form-group-with-delete">
              <input
                type="text"
                value={treatment}
                onChange={(e) => handleArrayChange('traitementEnCours', index, e.target.value)}
                placeholder="Ex: Fer (100mg/jour)"
              />
              <button 
                type="button" 
                onClick={() => removeTreatment(index)} 
                className="btn-delete-inline"
                title="Supprimer ce traitement"
              >
                🗑️
              </button>
            </div>
          ))}
          <button type="button" onClick={addTreatment} className="btn-secondary">
            + Ajouter un traitement
          </button>
        </section>

        {/* Allergies */}
        <section className="form-section">
          <h2>⚠️ Allergies</h2>
          {formData.allergies && formData.allergies.map((allergy, index) => (
            <div key={index} className="form-group-with-delete">
              <input
                type="text"
                value={allergy}
                onChange={(e) => handleArrayChange('allergies', index, e.target.value)}
                placeholder="Ex: Pénicilline, Arachides..."
              />
              <button 
                type="button" 
                onClick={() => removeAllergy(index)} 
                className="btn-delete-inline"
                title="Supprimer cette allergie"
              >
                
              </button>
            </div>
          ))}
          <button type="button" onClick={addAllergy} className="btn-secondary">
            + Ajouter une allergie
          </button>
        </section>

        {/* Contacts d'urgence */}
        <section className="form-section">
          <h2>📞 Contacts d'urgence</h2>
          {formData.contactsUrgence && formData.contactsUrgence.map((contact, index) => (
            <div key={index} className="contact-form-group">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    value={contact.nom}
                    onChange={(e) => handleContactChange(index, 'nom', e.target.value)}
                    placeholder="Nom du contact"
                  />
                </div>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="tel"
                    value={contact.telephone}
                    onChange={(e) => handleContactChange(index, 'telephone', e.target.value)}
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
                <div className="form-group">
                  <label>Relation</label>
                  <input
                    type="text"
                    value={contact.relation}
                    onChange={(e) => handleContactChange(index, 'relation', e.target.value)}
                    placeholder="Ex: Conjoint, Parent..."
                  />
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => removeContact(index)} 
                className="btn-delete-contact"
                title="Supprimer ce contact"
              >
                Supprimer ce contact
              </button>
            </div>
          ))}
          <button type="button" onClick={addContact} className="btn-secondary">
            + Ajouter un contact
          </button>
        </section>

        {/* Médecin traitant */}
        <section className="form-section">
          <h2>👨‍⚕️ Médecin traitant</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Nom du médecin</label>
              <input
                type="text"
                value={formData.medecinTraitant?.nom || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  medecinTraitant: { ...formData.medecinTraitant, nom: e.target.value }
                })}
                placeholder="Dr. Nom Prénom"
              />
            </div>
            <div className="form-group">
              <label>Téléphone</label>
              <input
                type="tel"
                value={formData.medecinTraitant?.telephone || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  medecinTraitant: { ...formData.medecinTraitant, telephone: e.target.value }
                })}
                placeholder="+33 1 23 45 67 89"
              />
            </div>
            <div className="form-group">
              <label>Adresse</label>
              <input
                type="text"
                value={formData.medecinTraitant?.adresse || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  medecinTraitant: { ...formData.medecinTraitant, adresse: e.target.value }
                })}
                placeholder="Adresse du cabinet"
              />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {isProfileComplete ? 'Enregistrer les modifications' : 'Créer le profil'}
          </button>
          {isEditing && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Annuler
            </button>
          )}
        </div>
      </form>
        </>
      )}
    </div>
  );
}

export default MedicalProfile;
