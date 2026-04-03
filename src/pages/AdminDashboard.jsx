import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [newUser, setNewUser] = useState({ username: '', password: '', fullName: '', rollNumber: '', branch: '', currentYear: 1, email: '' });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  
  // Attendance logic state
  const [attendanceModal, setAttendanceModal] = useState(null);
  const [courses, setCourses] = useState([]);
  const [attendanceData, setAttendanceData] = useState({ courseId: '', date: new Date().toISOString().split('T')[0], status: 'PRESENT' });
  const [attLoading, setAttLoading] = useState(false);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem('user'));
    if (!loggedUser || loggedUser.role !== 'ADMIN') {
      navigate('/login');
    } else {
      setUser(loggedUser);
      fetchStudents();
      fetchCourses();
    }
  }, [navigate]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/admin/students');
      setStudents(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/admin/courses');
      setCourses(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    setAttLoading(true);
    try {
      await axios.post(`http://localhost:8080/api/admin/students/${attendanceModal.id}/attendance`, attendanceData);
      alert('Attendance added successfully!');
      setAttendanceModal(null);
      setAttendanceData({ courseId: '', date: new Date().toISOString().split('T')[0], status: 'PRESENT' });
    } catch (e) {
      alert('Failed to add attendance: ' + (e.response?.data?.message || 'Error occurred'));
    } finally {
      setAttLoading(false);
    }
  };

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/admin/students', newUser);
      alert('Student created successfully!');
      setNewUser({ username: '', password: '', fullName: '', rollNumber: '', branch: '', currentYear: 1, email: '' });
      fetchStudents();
    } catch (e) {
      alert('Failed to create student: ' + (e.response?.data?.message || 'Error occurred'));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStudent = async (profileId) => {
    if (!window.confirm("Are you sure you want to delete this student and all their associated records?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/admin/students/${profileId}`);
      alert('Student deleted successfully!');
      fetchStudents();
    } catch (e) {
      alert('Failed to delete student: ' + (e.response?.data?.message || 'Error occurred'));
    }
  };

  if (!user) return null;

  return (
    <div className="dashboard">
      <div className="dashboard-header glass-panel" style={{ padding: '20px 40px' }}>
        <div style={{ textAlign: 'left' }}>
          <h1 className="title" style={{ fontSize: '2rem', marginBottom: 0 }}>Admin Dashboard</h1>
          <p className="subtitle" style={{ marginBottom: 0 }}>Welcome Administrator</p>
        </div>
        <div className="nav-wrap">
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', textAlign: 'left' }}>
          <h2>Add New Student</h2>
          <form onSubmit={handleCreateStudent} style={{ marginTop: '20px' }}>
            <input type="text" className="input-field" placeholder="Username" value={newUser.username} onChange={(e) => setNewUser({...newUser, username: e.target.value})} required />
            <input type="password" className="input-field" placeholder="Password" value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Full Name" value={newUser.fullName} onChange={(e) => setNewUser({...newUser, fullName: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Roll Number" value={newUser.rollNumber} onChange={(e) => setNewUser({...newUser, rollNumber: e.target.value})} required />
            <input type="text" className="input-field" placeholder="Branch" value={newUser.branch} onChange={(e) => setNewUser({...newUser, branch: e.target.value})} required />
            <input type="number" className="input-field" placeholder="Year" value={newUser.currentYear} onChange={(e) => setNewUser({...newUser, currentYear: e.target.value})} required />
            <input type="email" className="input-field" placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} required />
            <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '10px' }}>{loading ? 'Creating...' : 'Create Student'}</button>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '24px', textAlign: 'left', overflowX: 'auto' }}>
          <h2>Student Details</h2>
          <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--surface-border)', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Name</th>
                <th style={{ padding: '12px' }}>Username</th>
                <th style={{ padding: '12px' }}>Password</th>
                <th style={{ padding: '12px' }}>Roll Number</th>
                <th style={{ padding: '12px' }}>Branch</th>
                <th style={{ padding: '12px' }}>Year</th>
                <th style={{ padding: '12px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(std => (
                <tr key={std.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.fullName}</td>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.user?.username}</td>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.user?.password}</td>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.rollNumber}</td>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.branch}</td>
                  <td style={{ padding: '12px', color: 'var(--text-main)' }}>{std.currentYear}</td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-secondary" style={{ padding: '6px 10px', fontSize: '0.85rem' }} onClick={() => setAttendanceModal(std)}>Attendance</button>
                      <button className="btn-secondary" style={{ padding: '6px 10px', fontSize: '0.85rem', backgroundColor: 'var(--danger)', color: 'white', borderColor: 'var(--danger)' }} onClick={() => handleDeleteStudent(std.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {students.length === 0 && <tr><td colSpan="7" style={{ padding: '12px', textAlign: 'center' }}>No students found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {attendanceModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: '24px', minWidth: '300px' }}>
            <h2>Add Attendance - {attendanceModal.fullName}</h2>
            <form onSubmit={handleMarkAttendance} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <select className="input-field" value={attendanceData.courseId} onChange={(e) => setAttendanceData({...attendanceData, courseId: e.target.value})} required>
                <option value="">Select Course</option>
                {courses.map(c => <option key={c.id} value={c.id}>{c.courseName} ({c.courseCode})</option>)}
              </select>
              <input type="date" className="input-field" value={attendanceData.date} onChange={(e) => setAttendanceData({...attendanceData, date: e.target.value})} required max={new Date().toISOString().split('T')[0]} />
              <select className="input-field" value={attendanceData.status} onChange={(e) => setAttendanceData({...attendanceData, status: e.target.value})} required>
                <option value="PRESENT">PRESENT</option>
                <option value="ABSENT">ABSENT</option>
              </select>
              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button type="button" className="btn-secondary" onClick={() => setAttendanceModal(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={attLoading}>{attLoading ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
