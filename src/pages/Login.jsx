// Login.jsx - FIXED VERSION WITH AWAIT
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        throw new Error('Please fill in all fields');
      }

      if (!email.includes('@')) {
        throw new Error('Please enter a valid email');
      }

      // ✅ FIXED: Added AWAIT here
      const result = await login(email, password);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        throw new Error(result.error || 'Invalid credentials');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Inline styles
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
      padding: '20px'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      width: '100%',
      maxWidth: '400px',
      padding: '40px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px'
    },
    title: {
      color: '#1a237e',
      margin: '0 0 10px 0',
      fontSize: '2rem'
    },
    subtitle: {
      color: '#666',
      margin: '0',
      fontSize: '1rem'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      marginBottom: '8px',
      color: '#333',
      fontWeight: '500'
    },
    input: {
      padding: '12px',
      border: '1px solid #ddd',
      borderRadius: '6px',
      fontSize: '1rem'
    },
    error: {
      backgroundColor: '#ffebee',
      color: '#d32f2f',
      padding: '12px',
      borderRadius: '6px',
      fontSize: '0.9rem'
    },
    button: {
      background: 'linear-gradient(135deg, #3949ab, #1a237e)',
      color: 'white',
      border: 'none',
      padding: '14px',
      borderRadius: '6px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '10px'
    },
    disabledButton: {
      opacity: '0.6',
      cursor: 'not-allowed'
    },
    linkContainer: {
      textAlign: 'center',
      marginTop: '20px',
      color: '#666',
      fontSize: '0.95rem'
    },
    link: {
      color: '#3949ab',
      textDecoration: 'none',
      fontWeight: '500'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>🏆 Bumi Sports Academy</h1>
          <p style={styles.subtitle}>Welcome back! Please sign in to your account.</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.error}>{error}</div>}
          
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={styles.input}
            />
          </div>

          <button 
            type="submit" 
            style={{...styles.button, ...(loading ? styles.disabledButton : {})}}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <div style={styles.linkContainer}>
            Don't have an account? <Link to="/register" style={styles.link}>Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;