import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Appointment.css';

function Appointment() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Generate calendar dates for November 2025
  const dates = [
    { day: 'Dim', date: 18 },
    { day: 'Lun', date: 19 },
    { day: 'Mar', date: 20},
    { day: 'Mer', date: 21 },
    { day: 'Jeu', date: 22 },
    { day: 'Ven', date: 23 },
    { day: 'Sam', date: 24 },
  ];

  const timeSlots = [
    { time: '8:00 AM', available: true },
    { time: '9:30 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '10:30 AM', available: true },
    { time: '11:00 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '12:00 PM', available: true },
    { time: '12:30 PM', available: true },
    { time: '2:00 PM', available: true },
  ];

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      alert(`Rendez-vous réservé pour le ${selectedDate} à ${selectedTime}`);
      navigate('/');
    } else {
      alert('Veuillez sélectionner une date et une heure');
    }
  };

  return (
    <div className="appointment-page">
      {/* Header */}
      <header className="appointment-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 
        </button>
        <h1>Réserver un rendez-vous</h1>
        <button className="share-btn">⤴</button>
      </header>

      {/* Doctor Info */}
      <div className="doctor-profile">
        <div className="doctor-image">
          
        </div>
        <div className="doctor-details">
          <div className="rating-badge">
            ⭐ 4.9
          </div>
          <h2>Dr. Nom du médecin</h2>
          <p className="specialty">Cardiologie</p>
        </div>
      </div>

      {/* Date Selection */}
      <section className="date-section">
        <div className="section-title">
          <span>← Novembre 2025 →</span>
        </div>
        
        <div className="calendar-strip">
          {dates.map((item, index) => (
            <button
              key={index}
              className={`date-item ${item.selected || selectedDate === item.date ? 'selected' : ''}`}
              onClick={() => setSelectedDate(item.date)}
            >
              <span className="day-name">{item.day}</span>
              <span className="date-number">{item.date}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Time Selection */}
      <section className="time-section">
        <div className="section-title-with-count">
          <h3>Sélectionner l'heure</h3>
          <span className="slots-count">8 Créneaux</span>
        </div>

        <div className="time-slots-grid">
          {timeSlots.map((slot, index) => (
            <button
              key={index}
              className={`time-slot ${selectedTime === slot.time ? 'selected' : ''} ${!slot.available ? 'disabled' : ''}`}
              onClick={() => slot.available && setSelectedTime(slot.time)}
              disabled={!slot.available}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </section>

      {/* Book Button */}
      <div className="booking-footer">
        <button className="message-btn"></button>
        <button className="book-btn" onClick={handleBooking}>
          Réserver un rendez-vous
        </button>
      </div>
    </div>
  );
}

export default Appointment;
