import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import UsersPage from './pages/UsersPage.jsx';
import './App.css';

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<RegisterPage />} />
          <Route path="/usuarios" element={<UsersPage />} />
        </Routes>
      </div>
    </Router>
  );
}
