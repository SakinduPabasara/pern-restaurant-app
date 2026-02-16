import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const RESTAURANT_API = 'http://localhost:5000/api/restaurants';
const STATION_API = 'http://localhost:5000/api/stations';

function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [restaurant, setRestaurant] = useState(null);
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [name, setName] = useState('');
  const [titleType, setTitleType] = useState('Standard Table');
  const [status, setStatus] = useState('available');

  useEffect(() => {
    fetchRestaurant();
    fetchStations();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const response = await axios.get(`${RESTAURANT_API}/${id}`);
      setRestaurant(response.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to fetch restaurant');
      navigate('/');
    }
  };

  const fetchStations = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${STATION_API}?restaurant_id=${id}`);
      setStations(response.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to fetch stations');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Station name is required!');
      return;
    }
    
    try {
      await axios.post(STATION_API, {
        restaurant_id: Number(id),
        name: name.trim(),
        title_type: titleType,
        status
      });
      
      setName('');
      setTitleType('Standard Table');
      setStatus('available');
      fetchStations();
      alert('Station added successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to add station');
    }
  };

  const updateStationStatus = async (stationId, newStatus) => {
    try {
      await axios.put(`${STATION_API}/${stationId}`, {
        status: newStatus
      });
      fetchStations();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to update status');
    }
  };

  const deleteStation = async (stationId, stationName) => {
    if (window.confirm(`Delete "${stationName}"?`)) {
      try {
        await axios.delete(`${STATION_API}/${stationId}`);
        fetchStations();
        alert('Station deleted successfully!');
      } catch (error) {
        console.error('Error:', error);
        alert('Failed to delete station');
      }
    }
  };

  if (!restaurant) {
    return <div className="loading">Loading restaurant...</div>;
  }

  return (
    <div className="container">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Back to Restaurants
      </button>
      
      <div className="page-header">
        <h2>{restaurant.name}</h2>
        <p>📍 {restaurant.location || 'No location'}</p>
      </div>

      <div className="form-card">
        <h3>➕ Add New Station/Table</h3>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Station name (e.g., Table 1) *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input"
          />
          
          <select 
            value={titleType} 
            onChange={(e) => setTitleType(e.target.value)}
            className="select"
          >
            <option value="Standard Table">Standard Table</option>
            <option value="VIP Table">VIP Table</option>
            <option value="Bar Counter">Bar Counter</option>
            <option value="Outdoor Table">Outdoor Table</option>
            <option value="Private Dining">Private Dining</option>
            <option value="Booth">Booth</option>
          </select>
          
          <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
            className="select"
          >
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="reserved">Reserved</option>
          </select>
          
          <button type="submit" className="btn btn-primary">
            Add Station
          </button>
        </form>
      </div>

      <div className="station-section">
        <h3>🪑 Stations & Tables ({stations.length})</h3>
        
        {loading ? (
          <div className="loading">Loading stations...</div>
        ) : stations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🪑</div>
            <h4>No stations yet</h4>
            <p>Add your first station/table above!</p>
          </div>
        ) : (
          <div className="station-grid">
            {stations.map((station) => (
              <div 
                key={station.id} 
                className={`station-card status-${station.status}`}
              >
                <div className="station-header">
                  <h4>{station.name}</h4>
                  <span className={`status-badge ${station.status}`}>
                    {station.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="station-info">
                  <p><strong>Type:</strong> {station.title_type}</p>
                  <p><strong>Created:</strong> {new Date(station.createdAt).toLocaleDateString()}</p>
                </div>
                
                <div className="status-buttons">
                  <button 
                    onClick={() => updateStationStatus(station.id, 'available')}
                    disabled={station.status === 'available'}
                    className="status-btn available"
                    title="Set as Available"
                  >
                    Available
                  </button>
                  <button 
                    onClick={() => updateStationStatus(station.id, 'occupied')}
                    disabled={station.status === 'occupied'}
                    className="status-btn occupied"
                    title="Set as Occupied"
                  >
                    Occupied
                  </button>
                  <button 
                    onClick={() => updateStationStatus(station.id, 'reserved')}
                    disabled={station.status === 'reserved'}
                    className="status-btn reserved"
                    title="Set as Reserved"
                  >
                    Reserved
                  </button>
                </div>
                
                <button 
                  onClick={() => deleteStation(station.id, station.name)}
                  className="btn-delete-small"
                >
                  🗑️ Delete Station
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantDetails;