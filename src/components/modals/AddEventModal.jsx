// AddEventModal.jsx
import React, { useState } from 'react';
import './Modal.css';

const AddEventModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    sport: '',
    eventType: 'tournament'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sports = ['Football', 'Basketball', 'Tennis', 'Swimming', 'Athletics'];
  const eventTypes = [
    { value: 'tournament', label: 'Tournament' },
    { value: 'training', label: 'Training Session' },
    { value: 'match', label: 'Friendly Match' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'meeting', label: 'Coaches Meeting' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.title || !formData.date || !formData.location) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Adding event:', formData);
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

  // Set default date to tomorrow
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Schedule New Event</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Event Title *</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter event title"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter event description"
              rows="3"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={getTomorrowDate()}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Time</label>
              <input 
                type="time" 
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Location *</label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter event location"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Sport</label>
              <select 
                name="sport"
                value={formData.sport}
                onChange={handleChange}
              >
                <option value="">Select Sport</option>
                {sports.map(sport => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Event Type</label>
              <select 
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
              >
                {eventTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Scheduling...' : 'Schedule Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;