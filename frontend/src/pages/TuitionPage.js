import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TuitionPage() {
  const [user, setUser] = useState(null);
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ student: '', amount: '', status: 'paid' });

  const fetchPayments = async () => {
    const res = await axios.get('/api/tuition');
    // If user is a student, only show their own payments
    if (user && user.role === 'student') {
      setPayments(res.data.filter(p => p.student?._id === user.id));
    } else {
      setPayments(res.data);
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
      fetchPayments();
    }
  }, [user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('/api/tuition', form);
    setForm({ student: '', amount: '', status: 'paid' });
    fetchPayments();
  };

  return (
    <div>
      <h2>Tuition Payments</h2>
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
            <input className="form-control" name="amount" value={form.amount} onChange={handleChange} placeholder="Amount" type="number" required />
          </div>
          <div className="col-md-2">
            <select className="form-select" name="status" value={form.status} onChange={handleChange} required>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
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
          <i className="fas fa-info-circle"></i> You can view your tuition payment history below.
        </div>
      )}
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
          {payments.map(p => (
            <tr key={p._id}>
              <td>{p.student?.name || ''}</td>
              <td>{p.amount}</td>
              <td>{p.status}</td>
              <td>{new Date(p.paidAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TuitionPage;
