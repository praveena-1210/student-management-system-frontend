import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem('user'));
    if (!loggedUser || loggedUser.role !== 'STUDENT') {
      navigate('/login');
    } else {
      setUser(loggedUser);
      fetchStudentData(loggedUser.id);
    }
  }, [navigate]);

  const fetchStudentData = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/student/${userId}`);
      setData(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user || !data) return (
     <div className="page-container"><p>Loading dashboard...</p></div>
  );

  const { profile, attendances, results, courses } = data;

  return (
    <div className="dashboard">
      <div className="dashboard-header glass-panel" style={{ padding: '20px 40px' }}>
        <div style={{ textAlign: 'left' }}>
          <h1 className="title" style={{ fontSize: '2rem', marginBottom: 0 }}>Student Dashboard</h1>
          <p className="subtitle" style={{ marginBottom: 0 }}>Welcome, {profile.fullName}</p>
        </div>
        <div className="nav-wrap">
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', textAlign: 'left' }}>
        <h2>Profile Details</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '16px' }}>
          <div style={{ color: 'var(--text-main)' }}><strong>Full Name:</strong> {profile.fullName}</div>
          <div style={{ color: 'var(--text-main)' }}><strong>Email:</strong> {profile.email}</div>
          <div style={{ color: 'var(--text-main)' }}><strong>Roll Number:</strong> {profile.rollNumber}</div>
          <div style={{ color: 'var(--text-main)' }}><strong>Branch:</strong> {profile.branch}</div>
          <div style={{ color: 'var(--text-main)' }}><strong>Year of Study:</strong> {profile.currentYear}</div>
          <div style={{ color: 'var(--text-main)' }}><strong>Total Enrolled Courses:</strong> {courses ? courses.length : 0}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'left' }}>
          <h2>Attendance</h2>
          <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--surface-border)', textAlign: 'left' }}>
                 <th style={{ padding: '8px' }}>Course</th>
                 <th style={{ padding: '8px' }}>Date</th>
                 <th style={{ padding: '8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendances && attendances.map((att, index) => (
                <tr key={index} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <td style={{ padding: '8px', color: 'var(--text-main)' }}>{att.course.courseName}</td>
                  <td style={{ padding: '8px', color: 'var(--text-main)' }}>{att.date}</td>
                  <td style={{ padding: '8px', color: att.status === 'PRESENT' ? 'var(--success)' : 'var(--danger)' }}>
                    {att.status}
                  </td>
                </tr>
              ))}
              {(!attendances || attendances.length === 0) && <tr><td colSpan="3" style={{ padding: '8px', textAlign: 'center' }}>No attendance records</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="glass-panel" style={{ padding: '24px', textAlign: 'left' }}>
          <h2>Results & Backlogs</h2>
          <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--surface-border)', textAlign: 'left' }}>
                 <th style={{ padding: '8px' }}>Course</th>
                 <th style={{ padding: '8px' }}>Grade</th>
                 <th style={{ padding: '8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {results && results.map((res, index) => (
                <tr key={index} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <td style={{ padding: '8px', color: 'var(--text-main)' }}>{res.course.courseName}</td>
                  <td style={{ padding: '8px', color: 'var(--text-main)' }}>{res.grade}</td>
                  <td style={{ padding: '8px', color: res.backlog ? 'var(--danger)' : 'var(--success)', fontWeight: 'bold' }}>
                    {res.backlog ? 'BACKLOG' : 'PASS'}
                  </td>
                </tr>
              ))}
              {(!results || results.length === 0) && <tr><td colSpan="3" style={{ padding: '8px', textAlign: 'center' }}>No result records</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
