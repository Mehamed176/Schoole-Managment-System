require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const studentRoutes = require('./routes/student');
const tuitionRoutes = require('./routes/tuition');
const attendanceRoutes = require('./routes/attendance');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

app.use('/api/students', studentRoutes);
app.use('/api/tuition', tuitionRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI 

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('School Management API running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
