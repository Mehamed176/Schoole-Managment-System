import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AttendancePage() {
  const [user, setUser] = useState(null);
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ student: '', date: '', status: 'present' });

  const fetchRecords = async () => {
    try {
      const res = await axios.get('/api/attendance');
      console.log('Raw attendance data:', res.data);
      console.log('Current user:', user);
      
      // If user is a student, only show their own attendance
      if (user && user.role === 'student') {
        const studentRecords = res.data.filter(r => r.student?._id === user.id);
        console.log('Filtered student records:', studentRecords);
        setRecords(studentRecords);
      } else {
        setRecords(res.data);
      }
    } catch (err) {
      console.error('Error fetching attendance records:', err);
      setRecords([]);
    }
  };
  const fetchStudents = async () => {
    const res = await axios.get('/api/students');
    setStudents(res.data);
  };

  useEffect(() => { 
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
    fetchStudents(); 
  }, []);

  useEffect(() => {
    if (user) {
      fetchRecords();
    }
  }, [user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('/api/attendance', form);
    setForm({ student: '', date: '', status: 'present' });
    fetchRecords();
  };

  return (
    <div>
      <h2>Attendance</h2>
      {/* Only show add form for admin and teacher roles */}
      {user && user.role !== 'student' && (
        <form className="row g-3 mb-4" onSubmit={handleSubmit}>
          <div className="col-md-4">
            <select className="form-select" name="student" value={form.student} onChange={handleChange} required>
              <option value="">Select Student</option>
              {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="col-md-4">
            <input className="form-control" name="date" value={form.date} onChange={handleChange} type="date" required />
          </div>
          <div className="col-md-2">
            <select className="form-select" name="status" value={form.status} onChange={handleChange} required>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-100" type="submit">Add</button>
          </div>
        </form>
      )}
      {/* Show info message for students */}
      {user && user.role === 'student' && (
        <div className="alert alert-info">
          <i className="fas fa-info-circle"></i> You can view your attendance records below.
        </div>
      )}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Student</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r._id}>
              <td>{r.student?.name || ''}</td>
              <td>{new Date(r.date).toLocaleDateString()}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendancePage;
