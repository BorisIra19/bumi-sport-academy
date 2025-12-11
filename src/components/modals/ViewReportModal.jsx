// ViewReportModal.jsx
import React, { useState } from 'react';
import './Modal.css';

const ViewReportModal = ({ onClose }) => {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [generating, setGenerating] = useState(false);

  const reports = [
    { id: 'performance', name: 'Monthly Performance Report', description: 'Overall academy performance metrics' },
    { id: 'coaches', name: 'Coaches Activity Report', description: 'Detailed report on all coaches and their teams' },
    { id: 'teams', name: 'Teams Performance Report', description: 'Performance and attendance reports for all teams' },
    { id: 'financial', name: 'Financial Report', description: 'Revenue, expenses, and financial overview' },
    { id: 'attendance', name: 'Attendance Report', description: 'Student and coach attendance records' },
    { id: 'equipment', name: 'Equipment Usage Report', description: 'Equipment utilization and maintenance' }
  ];

  const handleGenerate = () => {
    if (!selectedReport) {
      alert('Please select a report type');
      return;
    }

    setGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      const selected = reports.find(r => r.id === selectedReport);
      alert(`Report "${selected.name}" generated successfully!\nCheck your downloads folder.`);
      setGenerating(false);
      onClose();
    }, 2000);
  };

  const handleDownloadSample = (reportId) => {
    const report = reports.find(r => r.id === reportId);
    alert(`Downloading sample "${report.name}"...\nThis is a demo feature.`);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Generate Reports</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="form-group">
            <label>Select Report Type</label>
            <select 
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="report-select"
            >
              <option value="">Choose a report...</option>
              {reports.map(report => (
                <option key={report.id} value={report.id}>
                  {report.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>End Date</label>
              <input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              />
            </div>
          </div>

          <div className="report-options">
            <h4>Available Reports</h4>
            <div className="reports-grid">
              {reports.map(report => (
                <div key={report.id} className="report-option">
                  <div className="report-icon">
                    {report.id === 'performance' && '📊'}
                    {report.id === 'coaches' && '👨‍🏫'}
                    {report.id === 'teams' && '⚽'}
                    {report.id === 'financial' && '💰'}
                    {report.id === 'attendance' && '📝'}
                    {report.id === 'equipment' && '🎾'}
                  </div>
                  <div className="report-info">
                    <h5>{report.name}</h5>
                    <p>{report.description}</p>
                  </div>
                  <button 
                    className="btn-sample"
                    onClick={() => handleDownloadSample(report.id)}
                  >
                    Sample
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button 
            type="button" 
            className="btn-submit" 
            onClick={handleGenerate}
            disabled={generating || !selectedReport}
          >
            {generating ? 'Generating...' : 'Generate Report'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewReportModal;