import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMedical } from '../context/MedicalContext';
import './Home.css';

function Home() {
  const { medicalProfile, getActiveDiseases, reminders } = useMedical();
  const navigate = useNavigate();
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const activeDiseases = getActiveDiseases();
  const activeReminders = reminders.filter(r => !r.completed);
  const nextAppointment = activeReminders[0];

  // Doctors data
  const doctors = [
    { id: 1, name: 'Dr. Ali Khan', specialty: 'Cardiologie', rating: 4.9, reviews: 190, image: '', available: true },
    { id: 2, name: 'Dr. Sarah Martin', specialty: 'Dermatologie', rating: 4.8, reviews: 165, image: '', available: true },
    { id: 3, name: 'Dr. Jean Dupont', specialty: 'Neurologie', rating: 4.7, reviews: 142, image: '', available: false },
    { id: 4, name: 'Dr. Marie Curie', specialty: 'Cardiologie', rating: 4.9, reviews: 203, image: '', available: true },
    { id: 5, name: 'Dr. Amadou Diallo', specialty: 'Hématologie', rating: 4.9, reviews: 215, image: '', available: true, description: 'Spécialiste en drépanocytose et anémie' },
    { id: 6, name: 'Dr. Fatima Niang', specialty: 'Hématologie', rating: 4.8, reviews: 188, image: '', available: true, description: 'Experte en drépanocytose' },
    { id: 7, name: 'Dr. Pierre Dubois', specialty: 'Oncologie', rating: 4.9, reviews: 256, image: '', available: true, description: 'Spécialiste en cancérologie' },
    { id: 8, name: 'Dr. Aïcha Touré', specialty: 'Oncologie', rating: 4.8, reviews: 198, image: '', available: true, description: 'Oncologue pédiatrique' },
    { id: 9, name: 'Dr. Moussa Koné', specialty: 'Hématologie', rating: 4.7, reviews: 176, image: '', available: true, description: 'Spécialiste en anémie et troubles sanguins' },
  ];

  const specialties = ['Tous', 'Cardiologie', 'Dermatologie', 'Neurologie', 'Hématologie', 'Oncologie'];

  const filteredDoctors = doctors.filter(doc => 
    (selectedSpecialty === 'Tous' || doc.specialty === selectedSpecialty) &&
    (searchQuery === '' || doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="home">
      {/* Header with greeting */}
      <header className="home-header-modern">
        <div className="greeting-section">
          <div className="user-avatar">
            <img src="https://ui-avatars.com/api/?name=User&background=5B7FFF&color=fff&size=48" alt="User" />
          </div>
          <div className="greeting-text">
            <p className="greeting-label">Bonjour !</p>
            <h1 className="user-name">{medicalProfile.prenom || 'Invité'} {medicalProfile.nom || ''}</h1>
          </div>
        </div>
        <Link to="/urgence" className="notification-btn">

        </Link>
      </header>

      {/* Search bar */}
      <div className="search-section">
        <div className="search-bar">
          <span className="search-icon"></span>
          <input 
            type="text" 
            placeholder="Rechercher un médecin, médicament, etc..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Upcoming Appointments */}
      {nextAppointment && (
        <section className="appointments-section">
          <div className="section-header">
            <h2>Rendez-vous à venir</h2>
            <Link to="/rappels" className="view-all-link">Voir tout</Link>
          </div>
          
          <div className="appointment-card">
            <div className="appointment-header">
              <div className="doctor-info-compact">
                <div className="doctor-avatar-compact"></div>
                <div>
                  <h3>Dr. Ali Khan</h3>
                  <p className="specialty-text">Cardiologie</p>
                </div>
              </div>
              <button className="video-call-btn"></button>
            </div>
            
            <div className="appointment-details">
              <div className="detail-item">
                <span className="detail-icon"></span>
                <div>
                  <p className="detail-label">Date</p>
                  <p className="detail-value">{new Date(nextAppointment.dateTime).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', weekday: 'long' })}</p>
                </div>
              </div>
              
              <div className="detail-item">
                <span className="detail-icon"></span>
                <div>
                  <p className="detail-label">Heure</p>
                  <p className="detail-value">{new Date(nextAppointment.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            </div>

            <div className="appointment-actions">
              <button className="btn-reschedule">Reprogrammer</button>
              <Link to="/profil" className="btn-view-profile">Voir le profil</Link>
            </div>
          </div>
        </section>
      )}

      {/* Popular Doctors */}
      <section className="doctors-section">
        <div className="section-header">
          <h2>Médecins populaires</h2>
          <Link to="/profil" className="view-all-link">Voir tout</Link>
        </div>

        {/* Specialty filters */}
        <div className="specialty-filters">
          {specialties.map(spec => (
            <button
              key={spec}
              className={`specialty-btn ${selectedSpecialty === spec ? 'active' : ''}`}
              onClick={() => setSelectedSpecialty(spec)}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Doctors list */}
        <div className="doctors-list">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="doctor-card" onClick={() => navigate('/appointment')}>
              <div className="doctor-card-header">
                <div className="doctor-avatar-large">{doctor.image}</div>
                <button className="favorite-btn"></button>
              </div>
              
              <div className="doctor-card-body">
                <h3>{doctor.name}</h3>
                <p className="doctor-specialty">{doctor.specialty}</p>
                
                <div className="doctor-rating">
                  <span className="star-icon">⭐</span>
                  <span className="rating-value">{doctor.rating}</span>
                  <span className="reviews-count">({doctor.reviews} Avis)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick access emergency button */}
      <Link to="/urgence" className="floating-emergency-btn" title="Mode Urgence">
      </Link>
    </div>
  );
}

export default Home;
