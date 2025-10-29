import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentHomePage({ user }) {
  const [attendance, setAttendance] = useState([]);
  const [tuition, setTuition] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Fetch attendance records
      const attendanceRes = await axios.get('/api/attendance');
      console.log('All attendance records:', attendanceRes.data);
      console.log('Current user ID:', user.id);
      
      // Try different matching strategies
      const userAttendance = attendanceRes.data.filter(a => {
        console.log('Checking attendance record:', a);
        console.log('Student ID in record:', a.student?._id);
        console.log('Student email in record:', a.student?.email);
        console.log('User email:', user.email);
        
        // Match by student ID or email
        return a.student?._id === user.id || a.student?.email === user.email;
      });
      
      console.log('Filtered attendance for user:', userAttendance);
      setAttendance(userAttendance);
      
      // Fetch tuition records
      const tuitionRes = await axios.get('/api/tuition');
      console.log('All tuition records:', tuitionRes.data);
      
      const userTuition = tuitionRes.data.filter(t => {
        console.log('Checking tuition record:', t);
        console.log('Student ID in record:', t.student?._id);
        console.log('Student email in record:', t.student?.email);
        
        // Match by student ID or email
        return t.student?._id === user.id || t.student?.email === user.email;
      });
      
      console.log('Filtered tuition for user:', userTuition);
      setTuition(userTuition);
    } catch (err) {
      console.error('Error fetching data:', err);
      setAttendance([]);
      setTuition([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  if (!user) return null;

  // Calculate summary statistics
  const attendanceStats = {
    total: attendance.length,
    present: attendance.filter(a => a.status === 'present').length,
    absent: attendance.filter(a => a.status === 'absent').length,
    attendanceRate: attendance.length > 0 ? Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100) : 0
  };

  const tuitionStats = {
    total: tuition.length,
    paid: tuition.filter(t => t.status === 'paid').length,
    pending: tuition.filter(t => t.status === 'pending').length,
    totalAmount: tuition.reduce((sum, t) => sum + t.amount, 0)
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Student Dashboard</h2>
        <button 
          className="btn btn-outline-primary" 
          onClick={fetchData} 
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh Data'}
        </button>
      </div>

      <h4>Profile</h4>
      <ul className="list-group mb-4">
        <li className="list-group-item"><b>Name:</b> {user.name}</li>
        <li className="list-group-item"><b>Email:</b> {user.email}</li>
        <li className="list-group-item"><b>Role:</b> {user.role}</li>
      </ul>

      {/* Summary Statistics */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Attendance Summary</h5>
              <p className="card-text">
                <strong>Total Records:</strong> {attendanceStats.total}<br/>
                <strong>Present:</strong> {attendanceStats.present}<br/>
                <strong>Absent:</strong> {attendanceStats.absent}<br/>
                <strong>Attendance Rate:</strong> {attendanceStats.attendanceRate}%
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Tuition Summary</h5>
              <p className="card-text">
                <strong>Total Payments:</strong> {tuitionStats.total}<br/>
                <strong>Paid:</strong> {tuitionStats.paid}<br/>
                <strong>Pending:</strong> {tuitionStats.pending}<br/>
                <strong>Total Amount:</strong> ${tuitionStats.totalAmount}
              </p>
            </div>
          </div>
        </div>
      </div>
      <h4>Attendance</h4>
      {attendance.length === 0 ? (
        <div className="alert alert-info">
          <i className="fas fa-info-circle"></i> No attendance records found. Check with your teacher if you believe this is an error.
        </div>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map(a => (
              <tr key={a._id}>
                <td>{new Date(a.date).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${a.status === 'present' ? 'bg-success' : 'bg-danger'}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h4>Tuition Payments</h4>
      {tuition.length === 0 ? (
        <div className="alert alert-info">
          <i className="fas fa-info-circle"></i> No tuition payment records found. Check with your teacher if you believe this is an error.
        </div>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Amount</th>
              <th>Status</th>
              <th>Paid At</th>
            </tr>
          </thead>
          <tbody>
            {tuition.map(t => (
              <tr key={t._id}>
                <td>${t.amount}</td>
                <td>
                  <span className={`badge ${t.status === 'paid' ? 'bg-success' : 'bg-warning'}`}>
                    {t.status}
                  </span>
                </td>
                <td>{new Date(t.paidAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentHomePage;
