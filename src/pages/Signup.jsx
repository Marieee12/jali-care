import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    prenom: '',
    nom: '',
    role: 'patient' // patient, proche, professionnel
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      // TODO: Intégrer Firebase Authentication
      // Pour l'instant, simulation locale
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Vérifier si l'email existe déjà
      if (users.find(u => u.email === formData.email)) {
        setError('Cet email est déjà utilisé');
        setLoading(false);
        return;
      }

      // Créer le nouvel utilisateur
      const newUser = {
        id: `user-${Date.now()}`,
        email: formData.email,
        password: formData.password, // En production, utiliser un hash !
        prenom: formData.prenom,
        nom: formData.nom,
        role: formData.role,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify(newUser));

      // Initialiser le profil médical
      const medicalProfile = {
        nom: formData.nom,
        prenom: formData.prenom,
        dateNaissance: '',
        groupeSanguin: '',
        anemie: { active: false },
        diabete: { active: false },
        epilepsie: { active: false },
        asthme: { active: false },
        maladieCardiaque: { active: false },
        traitementEnCours: [],
        allergies: [],
        contactsUrgence: [{ nom: '', telephone: '', relation: '' }],
        medecinTraitant: { nom: '', telephone: '', adresse: '' }
      };
      localStorage.setItem('medicalProfile', JSON.stringify(medicalProfile));

      navigate('/profil');
    } catch (err) {
      setError('Erreur lors de la création du compte. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Jali Care</h1>
          <h2>Créer un compte</h2>
          <p>Sécurisez vos informations médicales d'urgence</p>
        </div>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prenom">Prénom *</label>
              <input
                type="text"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Votre prénom"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nom">Nom *</label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Votre nom"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Je suis *</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="patient">Patient</option>
              <option value="proche">Proche d'un patient</option>
              <option value="professionnel">Professionnel de santé</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Au moins 6 caractères"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmer le mot de passe *</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Retapez votre mot de passe"
              required
            />
          </div>

          <button type="submit" className="btn-auth-primary" disabled={loading}>
            {loading ? 'Création du compte...' : 'Créer mon compte'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Déjà un compte ? <Link to="/connexion">Se connecter</Link>
          </p>
        </div>

        <div className="auth-terms">
          <p>
            En créant un compte, vous acceptez nos conditions d'utilisation 
            et notre politique de confidentialité des données médicales.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
