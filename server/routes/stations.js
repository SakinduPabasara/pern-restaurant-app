const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();               // CREATE ROUTER - Router handles all routes for /api/restaurants
const prisma = new PrismaClient();             // CREATE PRISMA CLIENT - This is our connection to the database


// ==========================================
// ROUTE 1: GET ALL STATIONS (with optional filter)
// ==========================================
// URL: GET http://localhost:5000/api/stations
// URL with filter: GET http://localhost:5000/api/stations?restaurant_id=1
// Purpose: Get all stations, or stations for a specific restaurant
router.get('/', async (req, res) => {
  try {
    // Get restaurant_id from query parameter (if provided) - Example: /api/stations?restaurant_id=1
    const { restaurant_id } = req.query;                   
    
    // If restaurant_id is provided, filter by it - If not provided, get all stations
    const where = restaurant_id ? { restaurant_id: Number(restaurant_id) } : {};
    
    // Query database
    const stations = await prisma.station.findMany({
      where,
      include: {
        restaurant: true                   // Include restaurant details
      },
      orderBy: {
        createdAt: 'desc'                  // Sort stations by creation date, newest first
      }
    });
    
    res.json(stations);                    // Send stations back as json response
  } catch (error) {
    console.error('Error fetching stations:', error);
    res.status(500).json({ error: 'Failed to fetch stations' });
  }
});


// ==========================================
// ROUTE 2: CREATE NEW STATION
// ==========================================
// URL: POST http://localhost:5000/api/stations
// Body: {
//   "restaurant_id": 1,
//   "name": "Table 1",
//   "title_type": "Standard Table",
//   "status": "available"
// }
// Purpose: Add a new station/table to a restaurant
router.post('/', async (req, res) => {
  try {
    const { restaurant_id, name, title_type, status } = req.body;      // Get data from request body
    
    // VALIDATION: Check required fields
    if (!restaurant_id || !name || !title_type) {
      return res.status(400).json({ 
        success: false, 
        message: "restaurant_id, name, and title_type are required" 
      });
    }
    
    // Create new station in database
    const station = await prisma.station.create({
      data: { 
        restaurant_id: Number(restaurant_id), 
        name: name.trim(), 
        title_type: title_type.trim(), 
        status: status || 'available' 
      }
    });
    
    // Send back created station
    res.status(201).json({ success: true, data: station });

  } catch (error) {
    console.error('Error creating station:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// ==========================================
// ROUTE 3: GET ONE STATION BY ID
// ==========================================
// URL: GET http://localhost:5000/api/stations/1
// Purpose: Get details of a specific station
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find station by id
    const station = await prisma.station.findUnique({
      where: { id: Number(id) },
      include: {
        restaurant: true              // Include restaurant details
      }
    });
    
    if (!station) {
      return res.status(404).json({ error: 'Station not found' });
    }
    
    res.json(station);               // Send station data back as json response

  } catch (error) {
    console.error('Error fetching station:', error);
    res.status(500).json({ error: 'Failed to fetch station' });
  }
});


// ==========================================
// ROUTE 4: UPDATE STATION
// ==========================================
// URL: PUT http://localhost:5000/api/stations/1
// Body: { "status": "occupied" }
// Purpose: Update station details (commonly used to change status)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, title_type, status } = req.body;
    
    // Build update object (only update provided fields)
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (title_type !== undefined) updateData.title_type = title_type;
    if (status !== undefined) updateData.status = status;
    
    // Update station in database
    const station = await prisma.station.update({
      where: { id: Number(id) },
      data: updateData
    });
    
    // Send back updated station
    res.json({ success: true, data: station });

  } catch (error) {
    console.error('Error updating station:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// ==========================================
// ROUTE 5: DELETE STATION
// ==========================================
// URL: DELETE http://localhost:5000/api/stations/1
// Purpose: Remove station from database
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Delete station
    await prisma.station.delete({
      where: { id: Number(id) }
    });
    
    res.json({ success: true, message: 'Station deleted successfully' });  // Send success message back
  } catch (error) {
    console.error('Error deleting station:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;


// GET    /api/stations              → Get all stations
// GET    /api/stations?restaurant_id=1 → Get stations for restaurant #1
// POST   /api/stations              → Create new station
// GET    /api/stations/:id          → Get one station
// PUT    /api/stations/:id          → Update station (change status)
// DELETE /api/stations/:id          → Delete station