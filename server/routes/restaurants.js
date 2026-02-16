const express = require('express');
const { PrismaClient } = require('@prisma/client');    //we are importing the PrismaClient class from the @prisma/client package. The PrismaClient is a class that provides methods to interact with our database using Prisma. By creating an instance of PrismaClient, we can perform various database operations such as querying, creating, updating, and deleting records in our database tables.

const router = express.Router();       // CREATE ROUTER - Router handles all routes for /api/restaurants
const prisma = new PrismaClient();     // CREATE PRISMA CLIENT - This is our connection to the database


// ==========================================
// ROUTE 1: GET ALL RESTAURANTS
// ==========================================
// URL: GET http://localhost:5000/api/restaurants
// Purpose: Get a list of all restaurants with their stations
router.get('/', async (req, res) => {
  try {
    const restaurants = await prisma.restaurant.findMany({      // Query database for all restaurants
      include: {                                                // Include related stations for each restaurant
        stations: true                                          // This gets all stations for each restaurant
      },
      orderBy: {
        createdAt: 'desc'                                       // Sort restaurants by creation date, newest first
      }
    });
    res.json(restaurants);                                      // Send the list of restaurants as a JSON response
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants' });  //500 Internal server error.
  }
});


// ==========================================
// ROUTE 2: GET ONE RESTAURANT BY ID
// ==========================================
// URL: GET http://localhost:5000/api/restaurants/1
// Purpose: Get details of a specific restaurant
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;               // Get id from URL parameter - Example: /api/restaurants/5 → id = 5.
    
    // Find restaurant with this specific id and include its stations
    const restaurant = await prisma.restaurant.findUnique({     
      where: { id: Number(id) },
      include: {
        stations: true                       // Include all stations
      }
    });
    
    // If restaurant doesn't exist
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    
    // Send restaurant data back as a json response
    res.json(restaurant);

  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant' });
  }
});


// ==========================================
// ROUTE 3: CREATE NEW RESTAURANT
// ==========================================
// URL: POST http://localhost:5000/api/restaurants
// Body: { "name": "Ocean View", "location": "Beach Road" }
// Purpose: Add a new restaurant to database
router.post('/', async (req, res) => {
  try {
    const { name, location } = req.body;             // Get data from request body
    
    if (!name || name.trim() === '') {               // VALIDATION: Check if name is provided
      return res.status(400).json({ error: 'Restaurant name is required' });
    }
    
    // Create new restaurant in database
    const restaurant = await prisma.restaurant.create({
      data: {
        name: name.trim(),                             // Remove extra spaces 
        location: location ? location.trim() : null
      }
    });
    
    res.status(201).json(restaurant);                  // Send back the created restaurant with status 201 (Created) 
  } catch (error) {
    console.error('Error creating restaurant:', error);
    res.status(500).json({ error: 'Failed to create restaurant' });
  }
});


// ==========================================
// ROUTE 4: UPDATE RESTAURANT
// ==========================================
// URL: PUT http://localhost:5000/api/restaurants/1
// Body: { "name": "New Name", "location": "New Location" }
// Purpose: Update existing restaurant
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;              // Get id from URL parameter - Example: /api/restaurants/5 → id = 5.
    const { name, location } = req.body;    // Get updated data from request body
    
    // Build update object (only update fields that are provided)
    const updateData = {};
    if (name !== undefined) updateData.name = name;              
    if (location !== undefined) updateData.location = location;
    
    // Update restaurant in database
    const restaurant = await prisma.restaurant.update({
      where: { id: Number(id) },
      data: updateData
    });
    
    // Send back updated restaurant
    res.json(restaurant);

  } catch (error) {
    console.error('Error updating restaurant:', error);
    res.status(500).json({ error: 'Failed to update restaurant' });
  }
});


// ==========================================
// ROUTE 5: DELETE RESTAURANT
// ==========================================
// URL: DELETE http://localhost:5000/api/restaurants/1
// Purpose: Remove restaurant from database
// Note: All stations will also be deleted (CASCADE)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;   
    
    // Delete restaurant from database
    await prisma.restaurant.delete({
      where: { id: Number(id) }
    });
    
    // Send success message back
    res.json({ message: 'Restaurant deleted successfully' });

  } catch (error) {
    console.error('Error deleting restaurant:', error);
    res.status(500).json({ error: 'Failed to delete restaurant' });
  }
});

// EXPORT ROUTER
// This makes the router available to index.js
module.exports = router;



// GET    /api/restaurants     → Get all restaurants
// GET    /api/restaurants/:id → Get one restaurant
// POST   /api/restaurants     → Create new restaurant
// PUT    /api/restaurants/:id → Update restaurant
// DELETE /api/restaurants/:id → Delete restaurant