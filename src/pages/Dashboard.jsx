// Dashboard.jsx - COMPLETE WITH WORKING LOGOUT
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  getStats, 
  getRecentActivities, 
  getEvents,
  addActivity
} from "../firebase/services";
import "./Dashboard.css";

// Import your pages
import Coaches from "./Coaches";
import Teams from "./Teams";
import Training from "./Training";
import Events from "./Events";

// Import modal components
import AddCoachModal from "../components/modals/AddCoachModal";
import AddEventModal from "../components/modals/AddEventModal";
import AddTeamModal from "../components/modals/AddTeamModal";
import ViewReportModal from "../components/modals/ViewReportModal";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activePage, setActivePage] = useState("dashboard");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  // Modal states
  const [showAddCoach, setShowAddCoach] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [showViewReport, setShowViewReport] = useState(false);
  
  // Dashboard data states
  const [stats, setStats] = useState({
    coaches: 0,
    teams: 0,
    events: 0,
    athletes: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navItems = [
    { name: "Dashboard", icon: "📊", key: "dashboard", path: "/dashboard" },
    { name: "Coaches", icon: "👨‍🏫", key: "coaches", path: "/coaches" },
    { name: "Teams", icon: "⚽", key: "teams", path: "/teams" },
    { name: "Training", icon: "🏋️", key: "training", path: "/training" },
    { name: "Events", icon: "📅", key: "events", path: "/events" },
    { name: "Profile", icon: "👤", key: "profile", path: "/profile" },
  ];

  // Fetch data from Firestore
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Fetch stats
        const statsResult = await getStats();
        if (statsResult.success) {
          setStats(statsResult.data);
        }

        // Fetch recent activities
        const activitiesResult = await getRecentActivities(5);
        if (activitiesResult.success) {
          setRecentActivities(activitiesResult.data);
        }

        // Fetch upcoming events
        const eventsResult = await getEvents();
        if (eventsResult.success) {
          const upcoming = eventsResult.data.slice(0, 4);
          setUpcomingEvents(upcoming);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Set active page based on URL
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("/coaches")) setActivePage("coaches");
    else if (path.includes("/teams")) setActivePage("teams");
    else if (path.includes("/training")) setActivePage("training");
    else if (path.includes("/events")) setActivePage("events");
    else if (path.includes("/profile")) setActivePage("profile");
    else setActivePage("dashboard");
  }, [location]);

  // Handle navigation click
  const handleNavClick = (item) => {
    setActivePage(item.key);
    navigate(item.path);
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Show logout confirmation
  const confirmLogout = () => {
    setShowLogoutConfirm(true);
  };

  // Handle stat card click
  const handleStatClick = (type) => {
    switch(type) {
      case 'coaches':
        navigate('/coaches');
        break;
      case 'teams':
        navigate('/teams');
        break;
      case 'events':
        navigate('/events');
        break;
      case 'athletes':
        alert('Athletes management page coming soon!');
        break;
    }
  };

  // Handle activity click
  const handleActivityClick = (activity) => {
    if (activity.link) {
      navigate(activity.link);
    }
  };

  // Handle event click
  const handleEventClick = (event) => {
    navigate(`/events`);
  };

  // Handle quick action buttons
  const handleQuickAction = (action) => {
    switch(action) {
      case 'addCoach':
        setShowAddCoach(true);
        break;
      case 'scheduleEvent':
        setShowAddEvent(true);
        break;
      case 'createTeam':
        setShowAddTeam(true);
        break;
      case 'viewReports':
        setShowViewReport(true);
        break;
    }
  };

  // Modal success handlers
  const handleAddCoachSuccess = async (coachData) => {
    setShowAddCoach(false);
    
    // Log activity
    await addActivity({
      type: 'coach',
      activity: `New coach added: ${coachData.name}`,
      userId: user?.uid,
      userEmail: user?.email
    });
    
    // Update stats
    setStats(prev => ({ ...prev, coaches: prev.coaches + 1 }));
  };

  const handleAddEventSuccess = async (eventData) => {
    setShowAddEvent(false);
    
    // Log activity
    await addActivity({
      type: 'event',
      activity: `New event scheduled: ${eventData.title}`,
      userId: user?.uid,
      userEmail: user?.email
    });
    
    // Update stats
    setStats(prev => ({ ...prev, events: prev.events + 1 }));
  };

  const handleAddTeamSuccess = async (teamData) => {
    setShowAddTeam(false);
    
    // Log activity
    await addActivity({
      type: 'team',
      activity: `New team created: ${teamData.name}`,
      userId: user?.uid,
      userEmail: user?.email
    });
    
    // Update stats
    setStats(prev => ({ ...prev, teams: prev.teams + 1 }));
  };

  // Format timestamp
  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Recently';
    
    try {
      const now = new Date();
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      const seconds = Math.floor((now - date) / 1000);
      
      if (seconds < 60) return 'Just now';
      if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
      if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
      return `${Math.floor(seconds / 86400)} days ago`;
    } catch (error) {
      return 'Recently';
    }
  };

  // Get activity icon
  const getActivityIcon = (type) => {
    switch(type) {
      case 'coach': return '👨‍🏫';
      case 'team': return '⚽';
      case 'event': return '📅';
      case 'training': return '🏋️';
      case 'equipment': return '🎾';
      case 'user': return '👤';
      default: return '📝';
    }
  };

  // Render loading state
  if (loading && activePage === 'dashboard') {
    return (
      <div className="dashboard-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>🏆 Bumi Sports</h2>
            <p>Academy Dashboard</p>
          </div>
          <div className="sidebar-nav">
            <div className="loading-nav"></div>
          </div>
          <div className="sidebar-footer">
            <button className="logout-btn">
              <span>🚪</span> Loading...
            </button>
          </div>
        </aside>
        <main className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading Dashboard Data...</p>
          </div>
        </main>
      </div>
    );
  }

  // Render different content based on current page
  const renderContent = () => {
    switch (activePage) {
      case "coaches":
        return <Coaches onAddCoach={() => setShowAddCoach(true)} />;
      case "teams":
        return <Teams onAddTeam={() => setShowAddTeam(true)} />;
      case "training":
        return <Training />;
      case "events":
        return <Events onAddEvent={() => setShowAddEvent(true)} />;
      case "profile":
        return (
          <div className="profile-content">
            <h2>Profile Settings</h2>
            <div className="profile-card">
              <div className="profile-header">
                <div className="profile-avatar">{user?.avatar || 'AD'}</div>
                <div className="profile-info">
                  <h3>{user?.name || 'Admin User'}</h3>
                  <p>{user?.email || 'admin@bumisports.com'}</p>
                  <span className="user-role">{user?.role || 'Admin'}</span>
                </div>
              </div>
              <div className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue={user?.name || 'Admin User'} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" defaultValue={user?.email || 'admin@bumisports.com'} />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1234567890" />
                </div>
                <button className="save-btn">Save Changes</button>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="dashboard-home">
            {/* Welcome Section */}
            <div className="welcome-section">
              <h2>Welcome to Bumi Sports Academy Dashboard</h2>
              <p className="welcome-text">Manage your sports academy efficiently from one place. Track coaches, teams, events, and training schedules.</p>
            </div>
            
            {/* Stats Cards */}
            <div className="stats-section">
              <h3>Academy Overview</h3>
              <div className="stats-cards">
                <div className="stat-card clickable" onClick={() => handleStatClick('coaches')}>
                  <div className="stat-icon">👨‍🏫</div>
                  <div className="stat-content">
                    <h3>{stats.coaches}</h3>
                    <p>Total Coaches</p>
                    <span className="view-link">View All →</span>
                  </div>
                </div>
                <div className="stat-card clickable" onClick={() => handleStatClick('teams')}>
                  <div className="stat-icon">⚽</div>
                  <div className="stat-content">
                    <h3>{stats.teams}</h3>
                    <p>Active Teams</p>
                    <span className="view-link">View All →</span>
                  </div>
                </div>
                <div className="stat-card clickable" onClick={() => handleStatClick('events')}>
                  <div className="stat-icon">📅</div>
                  <div className="stat-content">
                    <h3>{stats.events}</h3>
                    <p>Upcoming Events</p>
                    <span className="view-link">View All →</span>
                  </div>
                </div>
                <div className="stat-card clickable" onClick={() => handleStatClick('athletes')}>
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <h3>{stats.athletes}</h3>
                    <p>Total Athletes</p>
                    <span className="view-link">View All →</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Content Area - Two Columns */}
            <div className="main-content-grid">
              {/* Left Column */}
              <div className="left-column">
                {/* Quick Actions */}
                <div className="content-card">
                  <h3>Quick Actions</h3>
                  <div className="action-buttons">
                    <button className="action-btn" onClick={() => handleQuickAction('addCoach')}>
                      <span className="btn-icon">➕</span>
                      <span className="btn-text">Add New Coach</span>
                    </button>
                    <button className="action-btn" onClick={() => handleQuickAction('scheduleEvent')}>
                      <span className="btn-icon">📅</span>
                      <span className="btn-text">Schedule Event</span>
                    </button>
                    <button className="action-btn" onClick={() => handleQuickAction('createTeam')}>
                      <span className="btn-icon">⚽</span>
                      <span className="btn-text">Create Team</span>
                    </button>
                    <button className="action-btn" onClick={() => handleQuickAction('viewReports')}>
                      <span className="btn-icon">📊</span>
                      <span className="btn-text">View Reports</span>
                    </button>
                  </div>
                </div>

                {/* Recent Activities */}
                <div className="content-card">
                  <h3>Recent Activities</h3>
                  <div className="activities-list">
                    {recentActivities.length > 0 ? (
                      recentActivities.map((activity) => (
                        <div 
                          key={activity.id} 
                          className={`activity-item ${activity.link ? 'clickable' : ''}`}
                          onClick={() => activity.link && handleActivityClick(activity)}
                        >
                          <div className="activity-icon">
                            {getActivityIcon(activity.type)}
                          </div>
                          <div className="activity-details">
                            <p className="activity-text">{activity.activity}</p>
                            <span className="activity-time">
                              {formatTimeAgo(activity.timestamp)}
                            </span>
                          </div>
                          {activity.link && <span className="activity-arrow">→</span>}
                        </div>
                      ))
                    ) : (
                      <div className="no-data">No recent activities</div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Right Column */}
              <div className="right-column">
                {/* Upcoming Events */}
                <div className="content-card">
                  <h3>Upcoming Events</h3>
                  <div className="events-list">
                    {upcomingEvents.length > 0 ? (
                      upcomingEvents.map((event) => {
                        const eventDate = event.date ? new Date(event.date.seconds * 1000) : new Date();
                        const day = eventDate.getDate();
                        const month = eventDate.toLocaleString('default', { month: 'short' });
                        
                        return (
                          <div 
                            key={event.id} 
                            className="event-item clickable"
                            onClick={() => handleEventClick(event)}
                          >
                            <div className="event-date">
                              <div className="event-day">{day}</div>
                              <div className="event-month">{month}</div>
                            </div>
                            <div className="event-details">
                              <h4>{event.title || 'Untitled Event'}</h4>
                              <p>{eventDate.toLocaleDateString()} • {event.time || 'All day'}</p>
                            </div>
                            <button className="view-event-btn">View</button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="no-data">No upcoming events</div>
                    )}
                  </div>
                </div>

                {/* Performance Stats */}
                <div className="content-card">
                  <h3>Monthly Performance</h3>
                  <div className="performance-stats">
                    <div className="performance-item">
                      <span className="performance-label">Attendance Rate</span>
                      <div className="performance-bar">
                        <div className="bar-fill" style={{width: '85%'}}></div>
                      </div>
                      <span className="performance-value">85%</span>
                    </div>
                    <div className="performance-item">
                      <span className="performance-label">Training Completion</span>
                      <div className="performance-bar">
                        <div className="bar-fill" style={{width: '92%'}}></div>
                      </div>
                      <span className="performance-value">92%</span>
                    </div>
                    <div className="performance-item">
                      <span className="performance-label">Equipment Usage</span>
                      <div className="performance-bar">
                        <div className="bar-fill" style={{width: '78%'}}></div>
                      </div>
                      <span className="performance-value">78%</span>
                    </div>
                    <div className="performance-item">
                      <span className="performance-label">Coach Satisfaction</span>
                      <div className="performance-bar">
                        <div className="bar-fill" style={{width: '95%'}}></div>
                      </div>
                      <span className="performance-value">95%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // Get page title
  const getPageTitle = () => {
    switch (activePage) {
      case "coaches": return "Coaches Management";
      case "teams": return "Teams Management";
      case "training": return "Training Schedule";
      case "events": return "Events Calendar";
      case "profile": return "Profile Settings";
      default: return "Dashboard Overview";
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>🏆 Bumi Sports</h2>
          <p>Academy Dashboard</p>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.key}>
                <button 
                  className={`nav-link ${activePage === item.key ? 'active' : ''}`}
                  onClick={() => handleNavClick(item)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={confirmLogout}>
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="main-header">
          <h1>{getPageTitle()}</h1>
          <div className="user-info">
            <div className="user-avatar-small">{user?.avatar || 'AD'}</div>
            <div className="user-details">
              <span>Welcome, {user?.name?.split(' ')[0] || 'Admin'}!</span>
              <span className="user-email">{user?.email || 'admin@bumisports.com'}</span>
            </div>
          </div>
        </header>
        
        <div className="content-area">
          {renderContent()}
        </div>
      </main>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="modal-overlay" style={{zIndex: 3000}}>
          <div className="modal-content" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h3>Confirm Logout</h3>
              <button className="modal-close" onClick={() => setShowLogoutConfirm(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to logout from Bumi Sports Academy?</p>
            </div>
            <div className="modal-actions">
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={() => setShowLogoutConfirm(false)}
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="btn-submit" 
                onClick={handleLogout}
                style={{background: '#d32f2f'}}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showAddCoach && (
        <AddCoachModal 
          onClose={() => setShowAddCoach(false)}
          onSuccess={handleAddCoachSuccess}
        />
      )}
      
      {showAddEvent && (
        <AddEventModal 
          onClose={() => setShowAddEvent(false)}
          onSuccess={handleAddEventSuccess}
        />
      )}
      
      {showAddTeam && (
        <AddTeamModal 
          onClose={() => setShowAddTeam(false)}
          onSuccess={handleAddTeamSuccess}
        />
      )}
      
      {showViewReport && (
        <ViewReportModal 
          onClose={() => setShowViewReport(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;