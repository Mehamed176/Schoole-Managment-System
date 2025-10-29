import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TeacherPage() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [tuition, setTuition] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('present');

  useEffect(() => {
    axios.get('/api/students').then(res => setStudents(res.data));
    axios.get('/api/attendance').then(res => setAttendance(res.data));
    axios.get('/api/tuition').then(res => setTuition(res.data));
  }, []);

  const markAttendance = async e => {
    e.preventDefault();
    await axios.post('/api/attendance', { student: selectedStudent, date, status });
    axios.get('/api/attendance').then(res => setAttendance(res.data));
  };

  return (
    <div>
      <h2>Teacher Dashboard</h2>
      <h4>Mark Attendance</h4>
      <form className="row g-3 mb-4" onSubmit={markAttendance}>
        <div className="col-md-4">
          <select className="form-select" value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required>
            <option value="">Select Student</option>
            {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <input className="form-control" type="date" value={date} onChange={e => setDate(e.target.value)} required />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={status} onChange={e => setStatus(e.target.value)} required>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100" type="submit">Mark</button>
        </div>
      </form>
      <h4>Students</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Class</th>
            <th>Roll Number</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.class}</td>
              <td>{s.rollNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4>Tuition Status</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Student</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Paid At</th>
          </tr>
        </thead>
        <tbody>
          {tuition.map(t => (
            <tr key={t._id}>
              <td>{t.student?.name || ''}</td>
              <td>{t.amount}</td>
              <td>{t.status}</td>
              <td>{new Date(t.paidAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherPage;
