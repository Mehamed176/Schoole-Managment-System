import React, { useState } from 'react';
import axios from 'axios';

function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', form);
      setSuccess('Registration successful! You can now log in.');
      setError('');
      setForm({ name: '', email: '', password: '', role: 'student' });
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
      setSuccess('');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <h2>Register</h2>
        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
          </div>
          <div className="mb-3">
            <input className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
          </div>
          <div className="mb-3">
            <input className="form-control" name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required />
          </div>
          <div className="mb-3">
            <select className="form-select" name="role" value={form.role} onChange={handleChange} required>
              <option value="admin">Admin</option>
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
            </select>
          </div>
          <button className="btn btn-success w-100" type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
