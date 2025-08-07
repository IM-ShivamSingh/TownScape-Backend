const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db');
// const authRoutes = require('./routes/auth');
// const postRoutes = require('./routes/posts');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use('/auth', authRoutes);
// app.use('/posts', postRoutes);

// Connect to DB
connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));