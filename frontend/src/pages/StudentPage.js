import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', class: '', rollNumber: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = async () => {
    const res = await axios.get('/api/students');
    setStudents(res.data);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`/api/students/${editingId}`, form);
    } else {
      await axios.post('/api/students', form);
    }
    setForm({ name: '', email: '', class: '', rollNumber: '' });
    setEditingId(null);
    fetchStudents();
  };

  const handleEdit = student => {
    setForm(student);
    setEditingId(student._id);
  };

  const handleDelete = async id => {
    await axios.delete(`/api/students/${id}`);
    fetchStudents();
  };

  return (
    <div>
      <h2>Students</h2>
      <form className="row g-3 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        </div>
        <div className="col-md-3">
          <input className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="class" value={form.class} onChange={handleChange} placeholder="Class" required />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="Roll Number" required />
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100" type="submit">{editingId ? 'Update' : 'Add'}</button>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Class</th>
            <th>Roll Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.class}</td>
              <td>{s.rollNumber}</td>
              <td>
                <button className="btn btn-primary btn-sm me-2" onClick={() => handleEdit(s)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentPage;
