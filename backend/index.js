const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();
const studentRoutes = require('./routes/student.routes');

// Kết nối Database
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});