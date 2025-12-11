// Events.jsx
import React from 'react';

const Events = ({ onAddEvent }) => {
  return (
    <div className="page-content">
      <h2>Events Calendar</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button 
          onClick={onAddEvent}
          className="action-btn"
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #3949ab, #1a237e)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          + Schedule New Event
        </button>
        <input 
          type="text" 
          placeholder="Search events..." 
          style={{
            padding: '10px 15px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            width: '250px'
          }}
        />
      </div>
      <div className="events-list">
        <div className="event-item">
          <h3>📅 Football Tournament</h3>
          <p><strong>Date:</strong> Dec 25, 2024</p>
          <p><strong>Time:</strong> 2:00 PM</p>
          <p><strong>Location:</strong> Main Stadium</p>
        </div>
        <div className="event-item">
          <h3>🏀 Basketball Finals</h3>
          <p><strong>Date:</strong> Dec 28, 2024</p>
          <p><strong>Time:</strong> 4:00 PM</p>
          <p><strong>Location:</strong> Indoor Arena</p>
        </div>
      </div>
    </div>
  );
};

export default Events;