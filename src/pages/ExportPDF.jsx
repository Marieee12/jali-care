import { jsPDF } from 'jspdf';
import { useMedical } from '../context/MedicalContext';
import './ExportPDF.css';

function ExportPDF() {
  const { medicalProfile, getActiveDiseases, symptoms, crisisHistory } = useMedical();

  const generatePDF = () => {
    const doc = new jsPDF();
    let yPosition = 20;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;

    // Fonction pour ajouter une nouvelle page si nécessaire
    const checkAddPage = () => {
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = 20;
      }
    };

    // Titre
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text('DOSSIER MÉDICAL D\'URGENCE', 105, yPosition, { align: 'center' });
    yPosition += lineHeight * 2;

    // Informations personnelles
    doc.setFontSize(14);
    doc.text('INFORMATIONS PERSONNELLES', 20, yPosition);
    yPosition += lineHeight;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Nom: ${medicalProfile.prenom} ${medicalProfile.nom}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Date de naissance: ${medicalProfile.dateNaissance || 'Non renseigné'}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Groupe sanguin: ${medicalProfile.groupeSanguin || 'Non renseigné'}`, 20, yPosition);
    yPosition += lineHeight * 2;

    checkAddPage();

    // Maladies actives
    const activeDiseases = getActiveDiseases();
    if (activeDiseases.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('CONDITIONS MÉDICALES', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      activeDiseases.forEach(disease => {
        doc.text(`• ${disease}`, 25, yPosition);
        yPosition += lineHeight;
        checkAddPage();
      });
      yPosition += lineHeight;
    }

    // Anémie détails
    if (medicalProfile.anemie?.active) {
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text('Anémie:', 25, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`  Type: ${medicalProfile.anemie.type}`, 25, yPosition);
      yPosition += lineHeight;
      doc.text(`  Taux d'hémoglobine: ${medicalProfile.anemie.tauxHemoglobine}`, 25, yPosition);
      yPosition += lineHeight * 2;
      checkAddPage();
    }

    // Traitement en cours
    if (medicalProfile.traitementEnCours && medicalProfile.traitementEnCours.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('TRAITEMENT EN COURS', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      medicalProfile.traitementEnCours.forEach(treatment => {
        if (treatment) {
          doc.text(`• ${treatment}`, 25, yPosition);
          yPosition += lineHeight;
          checkAddPage();
        }
      });
      yPosition += lineHeight;
    }

    // Allergies
    if (medicalProfile.allergies && medicalProfile.allergies.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(255, 0, 0);
      doc.text('ALLERGIES', 20, yPosition);
      yPosition += lineHeight;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      medicalProfile.allergies.forEach(allergy => {
        if (allergy) {
          doc.text(`• ${allergy}`, 25, yPosition);
          yPosition += lineHeight;
          checkAddPage();
        }
      });
      yPosition += lineHeight;
    }

    // Contacts d'urgence
    if (medicalProfile.contactsUrgence && medicalProfile.contactsUrgence.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('CONTACTS D\'URGENCE', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      medicalProfile.contactsUrgence.forEach(contact => {
        if (contact.nom) {
          doc.text(`${contact.nom} (${contact.relation})`, 25, yPosition);
          yPosition += lineHeight;
          doc.text(`  Tél: ${contact.telephone}`, 25, yPosition);
          yPosition += lineHeight * 1.5;
          checkAddPage();
        }
      });
      yPosition += lineHeight;
    }

    // Médecin traitant
    if (medicalProfile.medecinTraitant?.nom) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('MÉDECIN TRAITANT', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`${medicalProfile.medecinTraitant.nom}`, 25, yPosition);
      yPosition += lineHeight;
      doc.text(`Tél: ${medicalProfile.medecinTraitant.telephone}`, 25, yPosition);
      yPosition += lineHeight;
      if (medicalProfile.medecinTraitant.adresse) {
        doc.text(`Adresse: ${medicalProfile.medecinTraitant.adresse}`, 25, yPosition);
        yPosition += lineHeight;
      }
      yPosition += lineHeight;
    }

    checkAddPage();

    // Statistiques symptômes
    if (symptoms.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('SUIVI DES SYMPTÔMES', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`${symptoms.length} entrées enregistrées`, 25, yPosition);
      yPosition += lineHeight * 2;
    }

    // Historique des crises
    if (crisisHistory.length > 0) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('HISTORIQUE DES INCIDENTS', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`${crisisHistory.length} incident(s) enregistré(s)`, 25, yPosition);
      yPosition += lineHeight * 2;
    }

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    const date = new Date().toLocaleDateString('fr-FR');
    doc.text(`Document généré le ${date} par Jali Care`, 105, pageHeight - 10, { align: 'center' });

    // Sauvegarder le PDF
    const filename = `dossier_medical_${medicalProfile.nom}_${date.replace(/\//g, '-')}.pdf`;
    doc.save(filename);
  };

  const shareProfile = () => {
    // Créer un lien de partage (peut être implémenté avec Firebase ou autre backend)
    const profileData = {
      nom: medicalProfile.nom,
      prenom: medicalProfile.prenom,
      groupeSanguin: medicalProfile.groupeSanguin,
      maladies: getActiveDiseases(),
      allergies: medicalProfile.allergies,
      contactsUrgence: medicalProfile.contactsUrgence
    };
    
    const shareText = `Profil médical d'urgence - ${medicalProfile.prenom} ${medicalProfile.nom}\n\nGroupe sanguin: ${medicalProfile.groupeSanguin}\n\nCe profil contient des informations médicales essentielles pour les urgences.`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Profil médical d\'urgence',
        text: shareText,
        url: window.location.origin + '/urgence'
      }).catch(err => console.log('Erreur de partage:', err));
    } else {
      alert('Partage non disponible sur ce navigateur. Utilisez l\'export PDF.');
    }
  };

  return (
    <div className="export-pdf">
      <h1>Export & Partage</h1>
      
      <div className="export-container">
        <div className="export-card">
          <h2>Export PDF</h2>
          <p>Téléchargez votre dossier médical complet au format PDF</p>
          <ul>
            <li>✓ Informations personnelles</li>
            <li>✓ Conditions médicales</li>
            <li>✓ Traitement en cours</li>
            <li>✓ Allergies</li>
            <li>✓ Contacts d'urgence</li>
            <li>✓ Médecin traitant</li>
            <li>✓ Statistiques symptômes et incidents</li>
          </ul>
          <button className="btn-primary btn-large" onClick={generatePDF}>
            Télécharger le PDF
          </button>
        </div>

        <div className="export-card">
          <h2>Partage</h2>
          <p>Partagez vos informations médicales avec votre médecin ou hôpital</p>
          <ul>
            <li>✓ Partage rapide</li>
            <li>✓ Informations essentielles uniquement</li>
            <li>✓ Lien sécurisé</li>
          </ul>
          <button className="btn-secondary btn-large" onClick={shareProfile}>
            Partager le profil
          </button>
        </div>
      </div>

      <div className="export-info">
        <h3>Informations importantes</h3>
        <ul>
          <li><strong>Confidentialité:</strong> Vos données sont stockées localement sur votre appareil</li>
          <li><strong>Mise à jour:</strong> Assurez-vous que votre profil est à jour avant d'exporter</li>
          <li><strong>Partage:</strong> Ne partagez vos informations qu'avec des professionnels de santé</li>
          <li><strong>Sauvegarde:</strong> Conservez une copie PDF à jour dans un endroit sûr</li>
        </ul>
      </div>
    </div>
  );
}

export default ExportPDF;
