import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (username && password) {
      try {
        setLoading(true);
        const response = await axios.post('http://localhost:8080/api/auth/login', {
          username,
          password
        });

        const user = response.data;
        // Save user to context or local storage
        localStorage.setItem('user', JSON.stringify(user));

        if (user.role === 'ADMIN') {
          navigate('/admin');
        } else {
          // Assuming Student role
          navigate('/student');
        }
      } catch (err) {
        setError('Invalid credentials or server is unreachable.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="page-container">
      <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Sign in to the system</p>

        {error && <div style={{ color: 'var(--danger)', marginBottom: '16px', fontWeight: 500 }}>{error}</div>}

        <form onSubmit={handleLogin}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ fontWeight: 500 }}>Username</label>
            <input
              type="text"
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>
          <div style={{ textAlign: 'left' }}>
            <label style={{ fontWeight: 500 }}>Password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '20px' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
