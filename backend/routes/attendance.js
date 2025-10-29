const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Create attendance record
router.post('/', async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all attendance records
router.get('/', async (req, res) => {
  try {
    const records = await Attendance.find().populate('student');
    // Filter out records with null student references (orphaned records)
    const validRecords = records.filter(record => record.student !== null);
    res.json(validRecords);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single attendance record
router.get('/:id', async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id).populate('student');
    if (!record) return res.status(404).json({ error: 'Attendance record not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update attendance record
router.put('/:id', async (req, res) => {
  try {
    const record = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!record) return res.status(404).json({ error: 'Attendance record not found' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete attendance record
router.delete('/:id', async (req, res) => {
  try {
    const record = await Attendance.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ error: 'Attendance record not found' });
    res.json({ message: 'Attendance record deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cleanup orphaned attendance records (records with invalid student references)
router.delete('/cleanup/orphaned', async (req, res) => {
  try {
    const allRecords = await Attendance.find().populate('student');
    const orphanedRecords = allRecords.filter(record => record.student === null);
    
    const orphanedIds = orphanedRecords.map(record => record._id);
    await Attendance.deleteMany({ _id: { $in: orphanedIds } });
    
    res.json({ 
      message: `Cleaned up ${orphanedIds.length} orphaned attendance records`,
      deletedCount: orphanedIds.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
