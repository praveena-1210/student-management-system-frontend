import { useLocation, useNavigate, Navigate } from 'react-router-dom';

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract data passed from login, or provide fallbacks if accessed directly
  const state = location.state;
  if (!state) {
     return <Navigate to="/login" replace />;
  }

  const { username, rollNumber } = state;

  // Mocking extra data based on login info
  const studentData = {
    branch: 'Computer Science',
    year: '3rd Year',
    rollNumber: rollNumber || 'N/A',
    attendance: '85%'
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header glass-panel" style={{ padding: '20px 40px' }}>
        <div style={{ textAlign: 'left' }}>
          <h1 className="title" style={{ fontSize: '2rem', marginBottom: 0 }}>Student Dashboard</h1>
          <p className="subtitle" style={{ marginBottom: 0 }}>Welcome, {username}</p>
        </div>
        <div className="nav-wrap">
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div className="grid-cards">
        <div className="stat-card glass-panel">
          <span className="stat-label">Branch</span>
          <span className="stat-value">{studentData.branch}</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Year of Study</span>
          <span className="stat-value">{studentData.year}</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Roll Number</span>
          <span className="stat-value">{studentData.rollNumber}</span>
        </div>
        <div className="stat-card glass-panel">
          <span className="stat-label">Attendance</span>
          <span className="stat-value" style={{ color: 'var(--success)' }}>{studentData.attendance}</span>
        </div>
      </div>
    </div>
  );
}
