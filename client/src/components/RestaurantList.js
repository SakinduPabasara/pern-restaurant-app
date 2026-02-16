import React, { useState, useEffect } from 'react';
import axios from 'axios';                      // For making HTTP requests
import { useNavigate } from 'react-router-dom';

// Backend API URL
const API_URL = 'http://localhost:5000/api/restaurants';

function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();     // Get restaurants from backend
  }, []);

  // FUNCTION: Fetch all restaurants from backend
  const fetchRestaurants = async () => {
    try {
      setLoading(true);

      // Make GET request to backend
      const response = await axios.get(API_URL);

      // response.data contains the array of restaurants
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to fetch restaurants. Make sure backend is running!');
    } finally {
      setLoading(false);
    }
  };

  // FUNCTION: Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();                // Prevent default form behavior (page reload)
    
    // VALIDATION: Check if name is empty
    if (!name.trim()) {
      alert('Restaurant name is required!');
      return;                          // Stop execution 
    }
    
    try {
      // Make POST request to create new restauran  
      await axios.post(API_URL, { 
        name: name.trim(), 
        location: location.trim() 
      });

      setName('');
      setLocation('');
      fetchRestaurants();
      alert('Restaurant added successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to add restaurant');
    }
  };

  // FUNCTION: Delete restaurant
  const deleteRestaurant = async (id, restaurantName) => {
    if (window.confirm(`Delete "${restaurantName}"? This will also delete all its stations.`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchRestaurants();
        alert('Restaurant deleted successfully!');
      } catch (error) {
        console.error('Error:', error);
        alert('Failed to delete restaurant');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading restaurants...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Restaurant Management</h2>
        <p>Manage your restaurants and their stations</p>
      </div>
      
      <div className="form-card">
        <h3>➕ Add New Restaurant</h3>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Restaurant name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input"
          />
          <input
            type="text"
            placeholder="Location (optional)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn btn-primary">
            Add Restaurant
          </button>
        </form>
      </div>

      <div className="restaurant-section">
        <h3>📋 Your Restaurants ({restaurants.length})</h3>
        
        {restaurants.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏪</div>
            <h4>No restaurants yet</h4>
            <p>Add your first restaurant above to get started!</p>
          </div>
        ) : (
          <div className="restaurant-grid">
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-card">
                <div className="card-header">
                  <h4>{restaurant.name}</h4>
                  <span className="station-count">
                    {restaurant.stations?.length || 0} stations
                  </span>
                </div>
                
                <div className="card-body">
                  <p className="location">
                    📍 {restaurant.location || 'No location specified'}
                  </p>
                  
                  <div className="station-summary">
                    {restaurant.stations && restaurant.stations.length > 0 ? (
                      <>
                        <span className="status-indicator available">
                          ✓ {restaurant.stations.filter(s => s.status === 'available').length} Available
                        </span>
                        <span className="status-indicator occupied">
                          ✗ {restaurant.stations.filter(s => s.status === 'occupied').length} Occupied
                        </span>
                        <span className="status-indicator reserved">
                          ⏰ {restaurant.stations.filter(s => s.status === 'reserved').length} Reserved
                        </span>
                      </>
                    ) : (
                      <span className="no-stations">No stations yet</span>
                    )}
                  </div>
                </div>
                
                <div className="card-actions">
                  <button 
                    onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                    className="btn btn-view"
                  >
                    View Details →
                  </button>
                  <button 
                    onClick={() => deleteRestaurant(restaurant.id, restaurant.name)}
                    className="btn btn-delete"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantList;



// **🔍 Component Flow:**
// ```
// 1. Component loads
//    ↓
// 2. useEffect runs → fetchRestaurants()
//    ↓
// 3. Axios makes GET request to backend
//    ↓
// 4. Backend returns restaurant data
//    ↓
// 5. setRestaurants updates state
//    ↓
// 6. Component re-renders with data
//    ↓
// 7. User sees restaurant cards