const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const spotRoutes = require('./routes/spotRoutes');
const countryRoutes = require('./routes/countryRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/spots', spotRoutes);
app.use('/api/countries', countryRoutes);

app.get('/', (req, res) => {
  res.send('Explore Bangladesh Server is running');
});

// Start Server
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
