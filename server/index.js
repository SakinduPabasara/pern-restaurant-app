//BACKEND - MAIN SERVER FILE

const express = require('express');
const cors = require('cors');                // CORS: Allows frontend (port 3000) to talk to backend (port 5000)
const dotenv = require('dotenv');            // Dotenv: Loads environment variables from .env file

dotenv.config();

const app = express();                       // This creates our web server
const PORT = process.env.PORT || 5000;       // PORT: Get from .env file, or use 5000 as default


// MIDDLEWARE SETUP
// Middleware = functions that run before your route handlers
app.use(cors());                             // 1. Enable CORS (Cross-Origin Resource Sharing) - Without this, React (localhost:3000) cannot talk to Express (localhost:5000)
app.use(express.json());                     // This allows us to read JSON data from request bodies


// IMPORT ROUTE FILES
// These files contain all the API endpoints related to restaurants and stations
const restaurantRoutes = require('./routes/restaurants');
const stationRoutes = require('./routes/stations');


// REGISTER ROUTES
app.use('/api/restaurants', restaurantRoutes);   // When someone visits /api/restaurants, use restaurantRoutes
app.use('/api/stations', stationRoutes);         // When someone visits /api/stations, use stationRoutes


// ROOT ROUTE (/)
// When someone visits http://localhost:5000/
app.get('/', (req, res) => {
  res.json({ message: 'Restaurant Management API is running!' });
});


// START THE SERVER
// Listen for requests on the specified port
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});