// AddTeamModal.jsx
import React, { useState } from 'react';
import './Modal.css';

const AddTeamModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    coachId: '',
    level: 'beginner',
    maxPlayers: '15',
    ageGroup: 'senior'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Sample coaches data
  const coaches = [
    { id: 1, name: 'John Doe', sport: 'Football' },
    { id: 2, name: 'Jane Smith', sport: 'Basketball' },
    { id: 3, name: 'Mike Johnson', sport: 'Tennis' },
    { id: 4, name: 'Sarah Williams', sport: 'Swimming' }
  ];

  const sports = ['Football', 'Basketball', 'Tennis', 'Swimming', 'Athletics'];
  const levels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'elite', label: 'Elite' }
  ];

  const ageGroups = [
    { value: 'junior', label: 'Junior (Under 18)' },
    { value: 'senior', label: 'Senior (18-35)' },
    { value: 'veteran', label: 'Veteran (35+)' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.name || !formData.sport) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Adding team:', formData);
      onSuccess();
      setLoading(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Filter coaches by selected sport
  const filteredCoaches = formData.sport 
    ? coaches.filter(coach => coach.sport === formData.sport)
    : coaches;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Create New Team</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Team Name *</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter team name"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Sport *</label>
            <select 
              name="sport"
              value={formData.sport}
              onChange={handleChange}
              required
            >
              <option value="">Select Sport</option>
              {sports.map(sport => (
                <option key={sport} value={sport}>{sport}</option>
              ))}
            </select>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Coach</label>
              <select 
                name="coachId"
                value={formData.coachId}
                onChange={handleChange}
              >
                <option value="">Select Coach (Optional)</option>
                {filteredCoaches.map(coach => (
                  <option key={coach.id} value={coach.id}>
                    {coach.name} ({coach.sport})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Skill Level</label>
              <select 
                name="level"
                value={formData.level}
                onChange={handleChange}
              >
                {levels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Maximum Players</label>
              <input 
                type="number" 
                name="maxPlayers"
                value={formData.maxPlayers}
                onChange={handleChange}
                min="1"
                max="50"
              />
            </div>
            
            <div className="form-group">
              <label>Age Group</label>
              <select 
                name="ageGroup"
                value={formData.ageGroup}
                onChange={handleChange}
              >
                {ageGroups.map(group => (
                  <option key={group.value} value={group.value}>
                    {group.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Team Description</label>
            <textarea 
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              placeholder="Enter team description (goals, focus areas, etc.)"
              rows="3"
            />
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Team'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTeamModal;