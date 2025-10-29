import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'teacher' });
  const [attendanceForm, setAttendanceForm] = useState({ student: '', date: '', status: 'present' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
      setError(''); // Clear any previous errors
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Fetch users error:', err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error('Fetch students error:', err);
    }
  };

  const fetchAttendanceRecords = async () => {
    try {
      const res = await axios.get('/api/attendance');
      setAttendanceRecords(res.data);
    } catch (err) {
      console.error('Fetch attendance error:', err);
    }
  };

  useEffect(() => { 
    fetchUsers(); 
    fetchStudents();
    fetchAttendanceRecords();
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAttendanceChange = e => setAttendanceForm({ ...attendanceForm, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/auth/admin/register', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('User added!');
      setError('');
      setForm({ name: '', email: '', password: '', role: 'teacher' });
      fetchUsers();
      fetchStudents(); // Refresh students list after adding a new student
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add user');
      setSuccess('');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this user?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
    } catch {
      setError('Failed to delete user');
    }
  };

  const handleAttendanceSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('/api/attendance', attendanceForm);
      setSuccess('Attendance record added!');
      setError('');
      setAttendanceForm({ student: '', date: '', status: 'present' });
      fetchAttendanceRecords();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add attendance record');
      setSuccess('');
    }
  };

  const handleCleanupOrphaned = async () => {
    if (!window.confirm('This will remove all tuition and attendance records with missing student references. Continue?')) return;
    try {
      const token = localStorage.getItem('token');
      const [tuitionResponse, attendanceResponse] = await Promise.all([
        axios.delete('/api/tuition/cleanup/orphaned', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.delete('/api/attendance/cleanup/orphaned', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      
      const totalCleaned = tuitionResponse.data.deletedCount + attendanceResponse.data.deletedCount;
      setSuccess(`Cleaned up ${totalCleaned} orphaned records (${tuitionResponse.data.deletedCount} tuition, ${attendanceResponse.data.deletedCount} attendance)`);
      setError('');
      fetchAttendanceRecords(); // Refresh attendance records after cleanup
    } catch (err) {
      setError('Failed to cleanup orphaned records');
      setSuccess('');
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h4>Add Teacher/Student</h4>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="row g-3 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        </div>
        <div className="col-md-3">
          <input className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        </div>
        <div className="col-md-3">
          <input className="form-control" name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required />
        </div>
        <div className="col-md-2">
          <select className="form-select" name="role" value={form.role} onChange={handleChange} required>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>
        </div>
        <div className="col-md-1">
          <button className="btn btn-success w-100" type="submit">Add</button>
        </div>
      </form>
      
      <h4>Add Attendance Record</h4>
      <form className="row g-3 mb-4" onSubmit={handleAttendanceSubmit}>
        <div className="col-md-4">
          <select className="form-select" name="student" value={attendanceForm.student} onChange={handleAttendanceChange} required>
            <option value="">Select Student</option>
            {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <input className="form-control" name="date" value={attendanceForm.date} onChange={handleAttendanceChange} type="date" required />
        </div>
        <div className="col-md-2">
          <select className="form-select" name="status" value={attendanceForm.status} onChange={handleAttendanceChange} required>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100" type="submit">Add</button>
        </div>
      </form>

      <div className="mb-4">
        <h4>Database Cleanup</h4>
        <p className="text-muted">Remove orphaned records (tuition/attendance records with missing student references)</p>
        <button className="btn btn-warning" onClick={handleCleanupOrphaned}>
          Cleanup Orphaned Records
        </button>
      </div>
      
      <h4>All Users</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                {u.role !== 'admin' && <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u._id)}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <h4>Attendance Records</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Student</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceRecords.map(record => (
            <tr key={record._id}>
              <td>{record.student?.name || 'Unknown Student'}</td>
              <td>{new Date(record.date).toLocaleDateString()}</td>
              <td>{record.status}</td>
            </tr>
          ))}
          {attendanceRecords.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center text-muted">No attendance records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPage;
