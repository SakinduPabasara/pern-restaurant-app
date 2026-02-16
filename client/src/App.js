import React from 'react';

// React Router: Enables navigation between pages without page reload
// BrowserRouter: Wraps entire app to enable routing
// Routes: Container for all Route components
// Route: Defines a path and what component to show
// Link: Creates clickable navigation links
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import our custom components
import RestaurantList from './components/RestaurantList';
import RestaurantDetails from './components/RestaurantDetails';

// Import styling
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-content">
            <h1>🍽️ Restaurant Manager</h1>
            <Link to="/" className="nav-link">Home</Link>
          </div>
        </nav>
        
        {/* ROUTES: Define what component shows for each URL */}
        <Routes>
          {/* 
            Route 1: Home page
            When URL is exactly "/", show RestaurantList component
          */}
          <Route path="/" element={<RestaurantList />} />

          {/* 
            Route 2: Restaurant details page
            When URL is "/restaurant/1" (or any id), show RestaurantDetails
            :id is a parameter - can be any number
          */}
          <Route path="/restaurant/:id" element={<RestaurantDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;



// URL: http://localhost:3000/
// → Shows: RestaurantList component (list of all restaurants)

// URL: http://localhost:3000/restaurant/1
// → Shows: RestaurantDetails component (details of restaurant #1)

// URL: http://localhost:3000/restaurant/5
// → Shows: RestaurantDetails component (details of restaurant #5)