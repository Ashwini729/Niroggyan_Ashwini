import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DoctorProfile from './pages/DoctorProfile';
import AppointmentForm from './pages/AppointmentForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<AppointmentForm />} />
      </Routes>
    </Router>
  );
}

export default App;
