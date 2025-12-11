// src/components/modals/AddCoachModal.jsx
import React, { useState } from 'react';
import { addCoach } from '../../firebase/services';
import './Modal.css';

const AddCoachModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sport: '',
    experience: '',
    specialization: '',
    qualification: '',
    bio: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const sports = ['Football', 'Basketball', 'Tennis', 'Swimming', 'Athletics', 'Gymnastics', 'Volleyball', 'Badminton'];
  const qualifications = ['None', 'Diploma', 'Bachelor', 'Master', 'PhD', 'Certified Coach'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validate form
    if (!formData.name || !formData.email || !formData.sport) {
      setError('Please fill in all required fields (*)');
      setLoading(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    // Add to Firestore
    try {
      const result = await addCoach(formData);
      
      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess(formData);
          onClose();
        }, 1500);
      } else {
        setError(result.error || 'Failed to add coach. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTextAreaChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      sport: '',
      experience: '',
      specialization: '',
      qualification: '',
      bio: ''
    });
    setError('');
    setSuccess(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Coach</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        {success ? (
          <div className="success-message">
            <div className="success-icon">✅</div>
            <h4>Coach Added Successfully!</h4>
            <p>Coach "{formData.name}" has been added to the system.</p>
            <p>Redirecting...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter coach's full name"
                  required
                  disabled={loading}
                />
              </div>
              
              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  disabled={loading}
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  disabled={loading}
                />
              </div>
              
              <div className="form-group">
                <label>Sport *</label>
                <select 
                  name="sport"
                  value={formData.sport}
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  <option value="">Select Sport</option>
                  {sports.map(sport => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Years of Experience</label>
                <input 
                  type="number" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Enter years of experience"
                  min="0"
                  max="50"
                  disabled={loading}
                />
              </div>
              
              <div className="form-group">
                <label>Qualification</label>
                <select 
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select Qualification</option>
                  {qualifications.map(qual => (
                    <option key={qual} value={qual}>{qual}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label>Specialization</label>
              <input 
                type="text" 
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="e.g., Offensive Strategy, Defensive Training"
                disabled={loading}
              />
            </div>
            
            <div className="form-group">
              <label>Bio/Description</label>
              <textarea 
                name="bio"
                value={formData.bio}
                onChange={handleTextAreaChange}
                placeholder="Enter coach's bio, achievements, or description"
                rows="3"
                disabled={loading}
              />
            </div>
            
            <div className="modal-actions">
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-submit" 
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-small"></span>
                    Adding...
                  </>
                ) : 'Add Coach'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddCoachModal;