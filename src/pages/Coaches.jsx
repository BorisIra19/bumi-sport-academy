// Coaches.jsx
import React from 'react';
import './Coaches.css';

const Coaches = ({ onAddCoach }) => {
  const coaches = [
    { id: 1, name: "John Doe", sport: "Football", experience: "5 years", email: "john@example.com" },
    { id: 2, name: "Jane Smith", sport: "Basketball", experience: "7 years", email: "jane@example.com" },
    { id: 3, name: "Mike Johnson", sport: "Tennis", experience: "3 years", email: "mike@example.com" },
    { id: 4, name: "Sarah Williams", sport: "Swimming", experience: "8 years", email: "sarah@example.com" },
  ];

  return (
    <div className="coaches-container">
      <div className="coaches-header">
        <h2>Coaches Management</h2>
        <div className="header-actions">
          <input 
            type="text" 
            placeholder="Search coaches..." 
            className="search-input"
          />
          <button className="add-coach-btn" onClick={onAddCoach}>
            + Add New Coach
          </button>
        </div>
      </div>
      
      <div className="coaches-grid">
        {coaches.map((coach) => (
          <div key={coach.id} className="coach-card">
            <div className="coach-header">
              <div className="coach-avatar">
                {coach.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="coach-info">
                <h3>{coach.name}</h3>
                <span className="sport-badge">{coach.sport}</span>
              </div>
            </div>
            
            <div className="coach-details">
              <p><strong>Experience:</strong> {coach.experience}</p>
              <p><strong>Email:</strong> {coach.email}</p>
            </div>
            
            <div className="coach-actions">
              <button className="btn-view">View</button>
              <button className="btn-edit">Edit</button>
              <button className="btn-delete">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coaches;