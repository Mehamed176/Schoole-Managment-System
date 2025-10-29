import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import StudentPage from './pages/StudentPage';
import TuitionPage from './pages/TuitionPage';
import AttendancePage from './pages/AttendancePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminPage from './pages/AdminPage';
import TeacherPage from './pages/TeacherPage';
import StudentHomePage from './pages/StudentHomePage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (user) => {
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-0">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">School Management</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              {user && user.role === 'admin' && (
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">Admin</Link>
                </li>
              )}
              {user && user.role === 'teacher' && (
                <li className="nav-item">
                  <Link className="nav-link" to="/teacher">Teacher</Link>
                </li>
              )}
              {user && user.role === 'student' && (
                <li className="nav-item">
                  <Link className="nav-link" to="/student">Student</Link>
                </li>
              )}
              {user && (user.role === 'admin' || user.role === 'teacher') && (
                <li className="nav-item">
                  <Link className="nav-link" to="/students">Students</Link>
                </li>
              )}
              {user && (user.role === 'admin' || user.role === 'student') && (
                <li className="nav-item">
                  <Link className="nav-link" to="/tuition">Tuition</Link>
                </li>
              )}
              {user && (
                <li className="nav-item">
                  <Link className="nav-link" to="/attendance">Attendance</Link>
                </li>
              )}
            </ul>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {!user && <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>}
              {!user && <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>}
              {user && <li className="nav-item"><button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button></li>}
            </ul>
          </div>
        </div>
      </nav>
      <div className="container-fluid px-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage />} />
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminPage /> : <Navigate to="/login" />} />
          <Route path="/teacher" element={user && user.role === 'teacher' ? <TeacherPage /> : <Navigate to="/login" />} />
          <Route path="/student" element={user && user.role === 'student' ? <StudentHomePage user={user} /> : <Navigate to="/login" />} />
          <Route path="/students" element={user && (user.role === 'admin' || user.role === 'teacher') ? <StudentPage /> : <Navigate to="/login" />} />
          <Route path="/tuition" element={user && (user.role === 'admin' || user.role === 'student') ? <TuitionPage /> : <Navigate to="/login" />} />
          <Route path="/attendance" element={user ? <AttendancePage /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
