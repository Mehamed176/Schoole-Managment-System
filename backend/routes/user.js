const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Student = require('../models/Student');
const TuitionPayment = require('../models/TuitionPayment');
const Attendance = require('../models/Attendance');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Middleware to check admin
function isAdmin(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  try {
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (decoded.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Middleware to check authentication
function isAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  try {
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Get all users
router.get('/', isAdmin, async (req, res) => {
  const users = await User.find({}, '-password');
  res.json(users);
});

// Delete user
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // If deleting a student user, also delete from Student collection and related records
    if (user.role === 'student') {
      // Find the student record by email (assuming email is unique identifier)
      const student = await Student.findOne({ email: user.email });
      
      if (student) {
        // Delete related tuition payments
        await TuitionPayment.deleteMany({ student: student._id });
        
        // Delete related attendance records
        await Attendance.deleteMany({ student: student._id });
        
        // Delete the student record
        await Student.findByIdAndDelete(student._id);
      }
    }

    // Delete the user
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get own profile (for teacher/student)
router.get('/me', isAuth, async (req, res) => {
  const user = await User.findById(req.user.id, '-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Update own profile (for student/teacher)
router.put('/me', isAuth, async (req, res) => {
  const updates = { ...req.body };
  if (updates.password) {
    updates.password = await bcrypt.hash(updates.password, 10);
  }
  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, select: '-password' });
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Get all students (for teachers)
router.get('/students', isAuth, async (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const students = await User.find({ role: 'student' }, '-password');
  res.json(students);
});

// Get all teachers (for admin/teacher)
router.get('/teachers', isAuth, async (req, res) => {
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const teachers = await User.find({ role: 'teacher' }, '-password');
  res.json(teachers);
});

module.exports = router;
