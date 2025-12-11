// Teams.jsx
import React from 'react';

const Teams = ({ onAddTeam }) => {
  return (
    <div className="page-content">
      <h2>Teams Management</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button 
          onClick={onAddTeam}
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
          + Add New Team
        </button>
        <input 
          type="text" 
          placeholder="Search teams..." 
          style={{
            padding: '10px 15px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            width: '250px'
          }}
        />
      </div>
      <div className="teams-grid">
        <div className="team-card">
          <h3>⚽ Football Team A</h3>
          <p><strong>Coach:</strong> John Doe</p>
          <p><strong>Players:</strong> 15</p>
          <p><strong>Level:</strong> Intermediate</p>
        </div>
        <div className="team-card">
          <h3>🏀 Basketball Team</h3>
          <p><strong>Coach:</strong> Jane Smith</p>
          <p><strong>Players:</strong> 12</p>
          <p><strong>Level:</strong> Advanced</p>
        </div>
      </div>
    </div>
  );
};

export default Teams;